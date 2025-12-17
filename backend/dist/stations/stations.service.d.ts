import { Repository } from 'typeorm';
import { Station } from './entities/station.entity';
import { CreateStationDto } from './dto/create-station.dto';
import { UpdateStationDto } from './dto/update-station.dto';
export declare class StationsService {
    private stationRepository;
    constructor(stationRepository: Repository<Station>);
    create(createStationDto: CreateStationDto, userId: number): Promise<Station>;
    findAll(): Promise<Station[]>;
    findOne(id: number): Promise<Station>;
    findByOwner(userId: number): Promise<Station[]>;
    update(id: number, updateStationDto: UpdateStationDto, userId: number, isAdmin: boolean): Promise<Station>;
    remove(id: number, userId: number, isAdmin: boolean): Promise<void>;
    startStream(id: number, userId: number): Promise<Station>;
    stopStream(id: number, userId: number): Promise<Station>;
    updateListenerCount(id: number, count: number): Promise<void>;
}
