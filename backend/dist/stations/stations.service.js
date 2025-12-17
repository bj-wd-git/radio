"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StationsService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const station_entity_1 = require("./entities/station.entity");
const crypto = __importStar(require("crypto"));
let StationsService = class StationsService {
    constructor(stationRepository) {
        this.stationRepository = stationRepository;
    }
    async create(createStationDto, userId) {
        const streamKey = crypto.randomBytes(16).toString('hex');
        const station = this.stationRepository.create({
            ...createStationDto,
            ownerId: userId,
            streamKey,
            status: station_entity_1.StationStatus.PENDING,
        });
        return this.stationRepository.save(station);
    }
    async findAll() {
        return this.stationRepository.find({
            relations: ['owner'],
            where: [
                { status: station_entity_1.StationStatus.APPROVED },
                { status: station_entity_1.StationStatus.LIVE },
            ],
            order: { isLive: 'DESC', createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const station = await this.stationRepository.findOne({
            where: { id },
            relations: ['owner'],
        });
        if (!station) {
            throw new common_1.NotFoundException(`Station with ID ${id} not found`);
        }
        return station;
    }
    async findByOwner(userId) {
        return this.stationRepository.find({
            where: { ownerId: userId },
            relations: ['owner'],
        });
    }
    async update(id, updateStationDto, userId, isAdmin) {
        const station = await this.findOne(id);
        if (!isAdmin && station.ownerId !== userId) {
            throw new common_1.ForbiddenException('You can only update your own stations');
        }
        Object.assign(station, updateStationDto);
        return this.stationRepository.save(station);
    }
    async remove(id, userId, isAdmin) {
        const station = await this.findOne(id);
        if (!isAdmin && station.ownerId !== userId) {
            throw new common_1.ForbiddenException('You can only delete your own stations');
        }
        await this.stationRepository.remove(station);
    }
    async startStream(id, userId) {
        const station = await this.findOne(id);
        if (station.ownerId !== userId) {
            throw new common_1.ForbiddenException('Only the station owner can start the stream');
        }
        station.isLive = true;
        station.status = station_entity_1.StationStatus.LIVE;
        return this.stationRepository.save(station);
    }
    async stopStream(id, userId) {
        const station = await this.findOne(id);
        if (station.ownerId !== userId) {
            throw new common_1.ForbiddenException('Only the station owner can stop the stream');
        }
        station.isLive = false;
        station.status = station_entity_1.StationStatus.OFFLINE;
        station.listenerCount = 0;
        return this.stationRepository.save(station);
    }
    async updateListenerCount(id, count) {
        await this.stationRepository.update(id, { listenerCount: count });
    }
};
exports.StationsService = StationsService;
exports.StationsService = StationsService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(station_entity_1.Station)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], StationsService);
//# sourceMappingURL=stations.service.js.map