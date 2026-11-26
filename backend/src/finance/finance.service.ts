import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { FirebaseService } from '../firebase/firebase.service';

@Injectable()
export class FinanceService {
  constructor(private readonly firebaseService: FirebaseService) {}

  async getOverview() {
    const balances = (await this.firebaseService.get<any>('finance/balances')) || {
      initialBalance: 0,
      totalIncome: 0,
      totalExpense: 0,
      currentBalance: 0,
    };
    const categories = (await this.firebaseService.get<any>('finance/categories')) || {
      income: [],
      expense: [],
    };
    const txMap = (await this.firebaseService.get<Record<string, any>>('finance/transactions')) || {};
    const transactions = Object.values(txMap).sort((a: any, b: any) => (a.date > b.date ? -1 : 1));

    // Dynamic calculate to ensure accuracy
    let calculatedIncome = 0;
    let calculatedExpense = 0;
    const expenseByCategory: Record<string, number> = {};
    const incomeByCategory: Record<string, number> = {};

    transactions.forEach((tx: any) => {
      if (tx.status === 'ACTIVE') {
        const amt = Number(tx.amount) || 0;
        if (tx.type === 'INCOME') {
          calculatedIncome += amt;
          incomeByCategory[tx.category] = (incomeByCategory[tx.category] || 0) + amt;
        } else if (tx.type === 'EXPENSE') {
          calculatedExpense += amt;
          expenseByCategory[tx.category] = (expenseByCategory[tx.category] || 0) + amt;
        }
      }
    });

    const initial = Number(balances.initialBalance) || 5000000;
    const currentBalance = initial + calculatedIncome - calculatedExpense;

    return {
      balances: {
        initialBalance: initial,
        totalIncome: calculatedIncome,
        totalExpense: calculatedExpense,
        currentBalance,
        lastUpdated: new Date().toISOString(),
      },
      categories,
      transactions,
      expenseByCategory,
      incomeByCategory,
    };
  }

  async getTransactions(query?: { type?: string; category?: string; status?: string }) {
    const overview = await this.getOverview();
    let list = overview.transactions;

    if (query?.type) {
      list = list.filter((tx: any) => tx.type === query.type);
    }
    if (query?.category) {
      list = list.filter((tx: any) => tx.category === query.category);
    }
    if (query?.status) {
      list = list.filter((tx: any) => tx.status === query.status);
    }

    return list;
  }

  async createTransaction(data: any, user: any) {
    const amount = Number(data.amount);
    if (!amount || amount <= 0) {
      throw new BadRequestException('Nominal transaksi harus lebih besar dari 0.');
    }

    const id = await this.firebaseService.push('finance/transactions', {
      date: data.date || new Date().toISOString().split('T')[0],
      type: data.type, // INCOME | EXPENSE
      category: data.category,
      amount,
      description: data.description,
      programId: data.programId || null,
      proofUrl: data.proofUrl || 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=600&auto=format&fit=crop&q=80',
      createdBy: user?.fullName || 'Bendahara HMPSI',
      status: 'ACTIVE',
      timestamp: new Date().toISOString(),
    });

    await this.syncBalance();

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'CREATE',
      'Keuangan',
      id,
      `Mencatat transaksi ${data.type} [${data.category}] sebesar Rp ${amount.toLocaleString('id-ID')} (${data.description})`,
    );

    return this.firebaseService.get(`finance/transactions/${id}`);
  }

  // PRD 13.6: Strict Anti-Delete. Corrections done through VOID / cancellation or note.
  async cancelTransaction(id: string, reason: string, user: any) {
    const tx = await this.firebaseService.get(`finance/transactions/${id}`);
    if (!tx) throw new NotFoundException('Transaksi tidak ditemukan');

    if (tx.status === 'VOID') {
      throw new BadRequestException('Transaksi sudah dibatalkan sebelumnya.');
    }

    await this.firebaseService.update(`finance/transactions/${id}`, {
      status: 'VOID',
      voidReason: reason || 'Pembatalan transaksi oleh Bendahara',
      voidedBy: user?.fullName || 'Bendahara',
      voidedAt: new Date().toISOString(),
    });

    await this.syncBalance();

    await this.firebaseService.logAudit(
      user?.id,
      user?.fullName,
      user?.role,
      'VOID',
      'Keuangan',
      id,
      `Membatalkan transaksi Rp ${tx.amount.toLocaleString('id-ID')} (${tx.description}). Alasan: ${reason}`,
    );

    return this.firebaseService.get(`finance/transactions/${id}`);
  }

  private async syncBalance() {
    const overview = await this.getOverview();
    await this.firebaseService.set('finance/balances', overview.balances);
  }
}
