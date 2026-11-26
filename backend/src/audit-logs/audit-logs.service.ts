import { Injectable } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class AuditLogsService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async findAll() {
    const logs = await this.firebaseService.get<any[]>('audit_logs');
    if (Array.isArray(logs)) {
      return logs;
    }
    if (logs && typeof logs === 'object') {
      return Object.values(logs).sort((a: any, b: any) => (a.timestamp > b.timestamp ? -1 : 1));
    }
    return [];
  }
}
