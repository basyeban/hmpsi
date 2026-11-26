export declare class UploadsController {
    uploadFile(file: Express.Multer.File): {
        success: boolean;
        url: string;
        filename: string;
        size: number;
        mimetype: string;
    };
}
