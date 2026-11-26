import { AttendanceService } from './attendance.service';
export declare class AttendanceController {
    private readonly attendanceService;
    constructor(attendanceService: AttendanceService);
    getSessions(): Promise<any[]>;
    getSession(id: string): Promise<any>;
    createSession(body: any, req: any): Promise<any>;
    toggleSession(id: string, req: any): Promise<any>;
    checkIn(body: any): Promise<{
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
    recordManual(id: string, body: any, req: any): Promise<{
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
    correctRecord(id: string, body: {
        status: string;
        notes?: string;
        correctionReason: string;
    }, req: any): Promise<any>;
}
