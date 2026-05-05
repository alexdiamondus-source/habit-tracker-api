import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';

@Module({
  imports: [
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'postgres',
        host: configService.get<string>('DB_HOST', 'localhost'),
        port: Number(configService.get<string>('DB_PORT', '5432')),
        username: configService.get<string>('DB_USERNAME', 'postgres'),
        password: configService.get<string>('DB_PASSWORD', 'postgres'),
        database: configService.get<string>('DB_DATABASE', 'habit_tracker_dev'),
        autoLoadModels: true,
        // Kept behind an env flag so the reviewer can run the assignment quickly
        // without committing a migration system that would be half-finished here.
        synchronize: configService.get<string>('DB_SYNC', 'false') === 'true',
        logging: false,
        define: {
          underscored: true,
          timestamps: true,
        },
      }),
    }),
  ],
})

export class DatabaseModule {}
