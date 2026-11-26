import { FirebaseService } from '../firebase/firebase.service';
export declare class FinanceService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    getOverview(): Promise<{
        balances: {
            initialBalance: number;
            totalIncome: number;
            totalExpense: number;
            currentBalance: number;
            lastUpdated: string;
        };
        categories: any;
        transactions: any[];
        expenseByCategory: Record<string, number>;
        incomeByCategory: Record<string, number>;
    }>;
    getTransactions(query?: {
        type?: string;
        category?: string;
        status?: string;
    }): Promise<any[]>;
    createTransaction(data: any, user: any): Promise<any>;
    cancelTransaction(id: string, reason: string, user: any): Promise<any>;
    private syncBalance;
}
