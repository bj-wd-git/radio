"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const auth_module_1 = require("./auth/auth.module");
const stations_module_1 = require("./stations/stations.module");
const chat_module_1 = require("./chat/chat.module");
const streaming_module_1 = require("./streaming/streaming.module");
const admin_module_1 = require("./admin/admin.module");
const user_entity_1 = require("./auth/entities/user.entity");
const station_entity_1 = require("./stations/entities/station.entity");
const chat_message_entity_1 = require("./chat/entities/chat-message.entity");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                useFactory: () => ({
                    type: 'mysql',
                    host: process.env.DB_HOST || '127.0.0.1',
                    port: parseInt(process.env.DB_PORT || '3306'),
                    username: process.env.DB_USERNAME || 'root',
                    password: process.env.DB_PASSWORD || 'password',
                    database: process.env.DB_DATABASE || 'essence_radio',
                    entities: [user_entity_1.User, station_entity_1.Station, chat_message_entity_1.ChatMessage],
                    synchronize: true,
                    logging: process.env.NODE_ENV === 'development',
                    retryAttempts: 20,
                    retryDelay: 3000,
                    autoLoadEntities: true,
                    connectTimeout: 60000,
                    extra: {
                        connectTimeout: 60000,
                    },
                }),
            }),
            auth_module_1.AuthModule,
            stations_module_1.StationsModule,
            chat_module_1.ChatModule,
            streaming_module_1.StreamingModule,
            admin_module_1.AdminModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map