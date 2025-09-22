import { Module } from '@nestjs/common';
import { AirQualityController } from './air-quality.controller';
import { AirQualityService } from './air-quality.service';
import { DataLoaderService } from './data-loader.service';
import { JsonStorageService } from '../../storage/json-storage.service';

@Module({
  controllers: [AirQualityController],
  providers: [AirQualityService, DataLoaderService, JsonStorageService],
})
export class AirQualityModule {}
