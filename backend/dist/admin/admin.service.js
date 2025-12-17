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
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AdminService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const station_entity_1 = require("../stations/entities/station.entity");
const user_entity_1 = require("../auth/entities/user.entity");
let AdminService = class AdminService {
    constructor(stationRepository, userRepository) {
        this.stationRepository = stationRepository;
        this.userRepository = userRepository;
    }
    async getDashboard() {
        const [totalStations, liveStations, totalUsers, pendingStations] = await Promise.all([
            this.stationRepository.count(),
            this.stationRepository.count({ where: { isLive: true } }),
            this.userRepository.count(),
            this.stationRepository.count({ where: { status: station_entity_1.StationStatus.PENDING } }),
        ]);
        return {
            totalStations,
            liveStations,
            totalUsers,
            pendingStations,
        };
    }
    async getAllStations() {
        return this.stationRepository.find({
            relations: ['owner'],
            order: { createdAt: 'DESC' },
        });
    }
    async getAllUsers() {
        return this.userRepository.find({
            relations: ['stations'],
            order: { createdAt: 'DESC' },
        });
    }
    async updateStationStatus(id, status) {
        const station = await this.stationRepository.findOne({ where: { id } });
        if (!station) {
            throw new Error('Station not found');
        }
        station.status = status;
        return this.stationRepository.save(station);
    }
    async updateUserStatus(id, isActive) {
        const user = await this.userRepository.findOne({ where: { id } });
        if (!user) {
            throw new Error('User not found');
        }
        user.isActive = isActive;
        return this.userRepository.save(user);
    }
};
exports.AdminService = AdminService;
exports.AdminService = AdminService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(station_entity_1.Station)),
    __param(1, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository])
], AdminService);
//# sourceMappingURL=admin.service.js.map