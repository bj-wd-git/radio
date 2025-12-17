import { AdminService } from './admin.service';
export declare class AdminController {
    private readonly adminService;
    constructor(adminService: AdminService);
    getDashboard(req: any): Promise<{
        totalStations: number;
        liveStations: number;
        totalUsers: number;
        pendingStations: number;
    }> | {
        error: string;
    };
    getAllStations(req: any): Promise<import("../stations/entities/station.entity").Station[]> | {
        error: string;
    };
    getAllUsers(req: any): Promise<import("../auth/entities/user.entity").User[]> | {
        error: string;
    };
    approveStation(id: string, req: any): Promise<import("../stations/entities/station.entity").Station> | {
        error: string;
    };
    rejectStation(id: string, req: any): Promise<import("../stations/entities/station.entity").Station> | {
        error: string;
    };
    activateUser(id: string, req: any): Promise<import("../auth/entities/user.entity").User> | {
        error: string;
    };
    deactivateUser(id: string, req: any): Promise<import("../auth/entities/user.entity").User> | {
        error: string;
    };
}
