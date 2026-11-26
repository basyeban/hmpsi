import { FinanceService } from './finance.service';
export declare class FinanceController {
    private readonly financeService;
    constructor(financeService: FinanceService);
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
    getTransactions(type?: string, category?: string, status?: string): Promise<any[]>;
    createTransaction(body: any, req: any): Promise<any>;
    cancelTransaction(id: string, reason: string, req: any): Promise<any>;
}
