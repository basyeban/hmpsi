"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FinanceService = void 0;
const common_1 = require("@nestjs/common");
const firebase_service_1 = require("../firebase/firebase.service");
let FinanceService = class FinanceService {
    constructor(firebaseService) {
        this.firebaseService = firebaseService;
    }
    async getOverview() {
        const balances = (await this.firebaseService.get('finance/balances')) || {
            initialBalance: 0,
            totalIncome: 0,
            totalExpense: 0,
            currentBalance: 0,
        };
        const categories = (await this.firebaseService.get('finance/categories')) || {
            income: [],
            expense: [],
        };
        const txMap = (await this.firebaseService.get('finance/transactions')) || {};
        const transactions = Object.values(txMap).sort((a, b) => (a.date > b.date ? -1 : 1));
        let calculatedIncome = 0;
        let calculatedExpense = 0;
        const expenseByCategory = {};
        const incomeByCategory = {};
        transactions.forEach((tx) => {
            if (tx.status === 'ACTIVE') {
                const amt = Number(tx.amount) || 0;
                if (tx.type === 'INCOME') {
                    calculatedIncome += amt;
                    incomeByCategory[tx.category] = (incomeByCategory[tx.category] || 0) + amt;
                }
                else if (tx.type === 'EXPENSE') {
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
    async getTransactions(query) {
        const overview = await this.getOverview();
        let list = overview.transactions;
        if (query?.type) {
            list = list.filter((tx) => tx.type === query.type);
        }
        if (query?.category) {
            list = list.filter((tx) => tx.category === query.category);
        }
        if (query?.status) {
            list = list.filter((tx) => tx.status === query.status);
        }
        return list;
    }
    async createTransaction(data, user) {
        const amount = Number(data.amount);
        if (!amount || amount <= 0) {
            throw new common_1.BadRequestException('Nominal transaksi harus lebih besar dari 0.');
        }
        const id = await this.firebaseService.push('finance/transactions', {
            date: data.date || new Date().toISOString().split('T')[0],
            type: data.type,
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
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'CREATE', 'Keuangan', id, `Mencatat transaksi ${data.type} [${data.category}] sebesar Rp ${amount.toLocaleString('id-ID')} (${data.description})`);
        return this.firebaseService.get(`finance/transactions/${id}`);
    }
    async cancelTransaction(id, reason, user) {
        const tx = await this.firebaseService.get(`finance/transactions/${id}`);
        if (!tx)
            throw new common_1.NotFoundException('Transaksi tidak ditemukan');
        if (tx.status === 'VOID') {
            throw new common_1.BadRequestException('Transaksi sudah dibatalkan sebelumnya.');
        }
        await this.firebaseService.update(`finance/transactions/${id}`, {
            status: 'VOID',
            voidReason: reason || 'Pembatalan transaksi oleh Bendahara',
            voidedBy: user?.fullName || 'Bendahara',
            voidedAt: new Date().toISOString(),
        });
        await this.syncBalance();
        await this.firebaseService.logAudit(user?.id, user?.fullName, user?.role, 'VOID', 'Keuangan', id, `Membatalkan transaksi Rp ${tx.amount.toLocaleString('id-ID')} (${tx.description}). Alasan: ${reason}`);
        return this.firebaseService.get(`finance/transactions/${id}`);
    }
    async syncBalance() {
        const overview = await this.getOverview();
        await this.firebaseService.set('finance/balances', overview.balances);
    }
};
exports.FinanceService = FinanceService;
exports.FinanceService = FinanceService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [firebase_service_1.FirebaseService])
], FinanceService);
//# sourceMappingURL=finance.service.js.map