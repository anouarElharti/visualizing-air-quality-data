import { Injectable, OnModuleInit } from '@nestjs/common';
import { AirQualityService } from './air-quality.service';
import * as path from 'path';
import * as fs from 'fs';

@Injectable()
export class DataLoaderService implements OnModuleInit {
  constructor(private readonly airQualityService: AirQualityService) {}

  async onModuleInit() {
    try {
      const csvFilePath = path.join(process.cwd(), '..', 'AirQualityUCI.csv');
      const xlsxFilePath = path.join(process.cwd(), '..', 'AirQualityUCI.xlsx');

      if (fs.existsSync(csvFilePath)) {
        console.log('Loading data from CSV file...');
        const result = await this.airQualityService.ingestData(csvFilePath);
        console.log(`✅ ${result.message} - ${result.count} records loaded from CSV`);
      } else if (fs.existsSync(xlsxFilePath)) {
        console.log('Loading data from XLSX file...');
        const result = await this.airQualityService.ingestData(xlsxFilePath);
        console.log(`✅ ${result.message} - ${result.count} records loaded from XLSX`);
      } else {
        console.log('⚠️ No data files found. Please ensure AirQualityUCI.csv or AirQualityUCI.xlsx exists in the project root.');
      }
    } catch (error) {
      console.error('❌ Error loading data:', error.message);
    }
  }
}
