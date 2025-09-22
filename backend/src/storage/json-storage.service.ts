import { Injectable } from '@nestjs/common';
import { AirQuality } from '../entities/air-quality.entity';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class JsonStorageService {
  private readonly dataFilePath = path.join(process.cwd(), 'air_quality_data.json');
  private data: AirQuality[] = [];

  constructor() {
    this.loadData();
  }

  async save(airQualityData: AirQuality[]): Promise<void> {
    this.data = airQualityData;
    await this.saveToFile();
  }

  async clear(): Promise<void> {
    this.data = [];
    await this.saveToFile();
  }

  async findAll(): Promise<AirQuality[]> {
    return this.data;
  }

  async findByDateRange(startDate: Date, endDate: Date): Promise<AirQuality[]> {
    return this.data.filter(item => 
      item.dateTime >= startDate && item.dateTime <= endDate
    );
  }

  private loadData(): void {
    try {
      if (fs.existsSync(this.dataFilePath)) {
        const rawData = fs.readFileSync(this.dataFilePath, 'utf-8');
        const jsonData = JSON.parse(rawData);
        this.data = jsonData.map(item => {
          const airQuality = new AirQuality();
          Object.assign(airQuality, item);
          airQuality.dateTime = new Date(item.dateTime);
          return airQuality;
        });
        console.log(`📖 Loaded ${this.data.length} records from local storage`);
      }
    } catch (error) {
      console.log('📝 No existing data file found, starting fresh');
      this.data = [];
    }
  }

  private async saveToFile(): Promise<void> {
    try {
      const jsonData = JSON.stringify(this.data, null, 2);
      fs.writeFileSync(this.dataFilePath, jsonData);
      console.log(`💾 Saved ${this.data.length} records to local storage`);
    } catch (error) {
      console.error('❌ Error saving data to file:', error.message);
    }
  }
}
