import { AppService } from './app.service';
export declare class AppController {
    private readonly appService;
    constructor(appService: AppService);
    getHello(): {
        message: string;
        status: string;
        timestamp: string;
    };
    getHealth(): {
        status: string;
        timestamp: string;
    };
}
