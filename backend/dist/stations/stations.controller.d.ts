import { StationsService } from './stations.service';
import { CreateStationDto } from './dto/create-station.dto';
import { UpdateStationDto } from './dto/update-station.dto';
export declare class StationsController {
    private readonly stationsService;
    constructor(stationsService: StationsService);
    create(createStationDto: CreateStationDto, req: any): Promise<import("./entities/station.entity").Station>;
    findAll(): Promise<import("./entities/station.entity").Station[]>;
    findOne(id: string): Promise<import("./entities/station.entity").Station>;
    findMyStations(req: any): Promise<import("./entities/station.entity").Station[]>;
    update(id: string, updateStationDto: UpdateStationDto, req: any): Promise<import("./entities/station.entity").Station>;
    remove(id: string, req: any): Promise<void>;
    startStream(id: string, req: any): Promise<import("./entities/station.entity").Station>;
    stopStream(id: string, req: any): Promise<import("./entities/station.entity").Station>;
}
