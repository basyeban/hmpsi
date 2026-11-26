import { FirebaseService } from '../firebase/firebase.service';
export declare class AttendanceService {
    private readonly firebaseService;
    constructor(firebaseService: FirebaseService);
    getSessions(): Promise<any[]>;
    getSession(id: string): Promise<any>;
    createSession(data: any, user: any): Promise<any>;
    toggleSessionStatus(id: string, user: any): Promise<any>;
    submitAttendance(data: {
        sessionId?: string;
        qrToken?: string;
        studentName: string;
        nim: string;
        status?: string;
        notes?: string;
    }): Promise<{
        success: boolean;
        message: string;
        record: {
            id: string;
            studentName: string;
            nim: string;
            status: string;
            sessionTitle: any;
        };
    }>;
    recordManual(sessionId: string, body: any, user: any): Promise<{
        success: boolean;
        message: string;
        record: {
            id: string;
            studentName: string;
            nim: string;
            status: string;
            sessionTitle: any;
        };
    }>;
    correctAttendanceRecord(recordId: string, data: {
        status: string;
        notes?: string;
        correctionReason: string;
    }, user: any): Promise<any>;
}
