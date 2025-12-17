import { Repository } from 'typeorm';
import { Station, StationStatus } from '../stations/entities/station.entity';
import { User } from '../auth/entities/user.entity';
export declare class AdminService {
    private stationRepository;
    private userRepository;
    constructor(stationRepository: Repository<Station>, userRepository: Repository<User>);
    getDashboard(): Promise<{
        totalStations: number;
        liveStations: number;
        totalUsers: number;
        pendingStations: number;
    }>;
    getAllStations(): Promise<Station[]>;
    getAllUsers(): Promise<User[]>;
    updateStationStatus(id: number, status: StationStatus): Promise<Station>;
    updateUserStatus(id: number, isActive: boolean): Promise<User>;
}
