import { Injectable, UnauthorizedException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';
import { Role } from '../common/enums/role.enum';

@Injectable()
export class AuthService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async validateUserToken(authHeader?: string) {
    if (!authHeader) {
      return null;
    }

    const token = authHeader.replace(/^Bearer\s+/i, '').trim();
    if (!token) {
      return null;
    }

    // Support dev tokens or Firebase token simulation
    const users = (await this.firebaseService.get<Record<string, any>>('users')) || {};
    
    // Check if token matches standard demo keys or user emails
    if (token.startsWith('demo-token-')) {
      const roleStr = token.replace('demo-token-', '').toUpperCase();
      const targetUser = Object.values(users).find((u: any) => u.role === roleStr);
      if (targetUser) {
        return targetUser;
      }
    }

    // Also check by user ID or email in the token
    const user = Object.values(users).find(
      (u: any) => u.id === token || u.email === token || `Bearer ${u.id}` === authHeader
    );

    if (user) {
      return user;
    }

    // Default admin fallback for testing if token is 'admin' or 'secret'
    if (token.toLowerCase().includes('admin')) {
      return {
        id: 'usr-admin',
        fullName: 'Fajar Pratama (Ketua Umum)',
        email: 'admin@hmpsi.org',
        role: Role.ADMIN,
      };
    }
    if (token.toLowerCase().includes('sekretaris')) {
      return {
        id: 'usr-sekretaris',
        fullName: 'Dinda Larasati (Sekretaris)',
        email: 'sekretaris@hmpsi.org',
        role: Role.SEKRETARIS,
      };
    }
    if (token.toLowerCase().includes('bendahara')) {
      return {
        id: 'usr-bendahara',
        fullName: 'Nabila Putri (Bendahara)',
        email: 'bendahara@hmpsi.org',
        role: Role.BENDAHARA,
      };
    }

    return null;
  }

  async login(email: string, roleRequested?: Role) {
    const users = (await this.firebaseService.get<Record<string, any>>('users')) || {};
    let matchedUser = Object.values(users).find((u: any) => u.email.toLowerCase() === email.toLowerCase());

    if (!matchedUser && roleRequested) {
      matchedUser = Object.values(users).find((u: any) => u.role === roleRequested);
    }

    if (!matchedUser) {
      throw new UnauthorizedException('Kredensial atau email tidak ditemukan di database pengurus.');
    }

    if (!matchedUser.isActive) {
      throw new UnauthorizedException('Akun pengurus sedang non-aktif.');
    }

    // Update lastLogin
    await this.firebaseService.update(`users/${matchedUser.id}`, {
      lastLogin: new Date().toISOString(),
    });

    await this.firebaseService.logAudit(
      matchedUser.id,
      matchedUser.fullName,
      matchedUser.role,
      'LOGIN',
      'Auth',
      matchedUser.id,
      `Pengurus login ke sistem dengan role ${matchedUser.role}`,
    );

    return {
      token: `demo-token-${matchedUser.role.toLowerCase()}`,
      user: {
        id: matchedUser.id,
        email: matchedUser.email,
        fullName: matchedUser.fullName,
        role: matchedUser.role,
      },
    };
  }
}
