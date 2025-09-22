import { Injectable } from '@nestjs/common';
import { AirQuality } from '../../entities/air-quality.entity';
import { JsonStorageService } from '../../storage/json-storage.service';
import * as fs from 'fs';
import * as path from 'path';
import * as XLSX from 'xlsx';

@Injectable()
export class AirQualityService {
  constructor(
    private readonly jsonStorage: JsonStorageService,
  ) {}

  async ingestData(filePath: string): Promise<{ message: string; count: number }> {
    let rows: any[][] = [];
    const fileExtension = path.extname(filePath).toLowerCase();

    if (fileExtension === '.csv') {
      rows = this.parseCSV(filePath);
    } else if (fileExtension === '.xlsx' || fileExtension === '.xls') {
      rows = this.parseXLSX(filePath);
    } else {
      throw new Error('Unsupported file format. Please use CSV or XLSX files.');
    }

    const airQualityData: AirQuality[] = [];

    for (let i = 1; i < rows.length; i++) {
      const row = rows[i];
      
      if (row.length >= 15) {
        const [date, time, co, pt08s1Co, nmhc, c6h6, pt08s2Nmhc, nox, pt08s3Nox, no2, pt08s4No2, pt08s5O3, temperature, relativeHumidity, absoluteHumidity] = row;
        
        const dateTimeStr = `${date} ${time}`;
        const dateTime = this.parseDateTime(dateTimeStr);
        
        if (dateTime) {
          const airQuality = new AirQuality();
          airQuality.dateTime = dateTime;
          airQuality.co = this.parseFloat(co);
          airQuality.pt08s1Co = this.parseInt(pt08s1Co);
          airQuality.nmhc = this.parseFloat(nmhc);
          airQuality.c6h6 = this.parseFloat(c6h6);
          airQuality.pt08s2Nmhc = this.parseInt(pt08s2Nmhc);
          airQuality.nox = this.parseFloat(nox);
          airQuality.pt08s3Nox = this.parseInt(pt08s3Nox);
          airQuality.no2 = this.parseFloat(no2);
          airQuality.pt08s4No2 = this.parseInt(pt08s4No2);
          airQuality.pt08s5O3 = this.parseInt(pt08s5O3);
          airQuality.temperature = this.parseFloat(temperature);
          airQuality.relativeHumidity = this.parseFloat(relativeHumidity);
          airQuality.absoluteHumidity = this.parseFloat(absoluteHumidity);
          
          airQualityData.push(airQuality);
        }
      }
    }

    await this.jsonStorage.clear();
    await this.jsonStorage.save(airQualityData);

    return {
      message: 'Data ingested successfully',
      count: airQualityData.length
    };
  }

  private parseCSV(filePath: string): any[][] {
    const csvData = fs.readFileSync(filePath, 'utf-8');
    const lines = csvData.split('\n');
    return lines.map(line => line.split(';')).filter(row => row.length > 1);
  }

  private parseXLSX(filePath: string): any[][] {
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    return XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as any[][];
  }

  async getTimeSeriesData(parameter: string, startDate?: string, endDate?: string): Promise<any[]> {
    let data: AirQuality[];

    if (startDate && endDate) {
      data = await this.jsonStorage.findByDateRange(new Date(startDate), new Date(endDate));
    } else {
      data = await this.jsonStorage.findAll();
    }
    
    return data
      .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())
      .map(item => ({
        dateTime: item.dateTime,
        value: item[parameter] || null,
      }));
  }

  async getParameterData(parameter: string): Promise<any[]> {
    const data = await this.jsonStorage.findAll();

    return data
      .sort((a, b) => a.dateTime.getTime() - b.dateTime.getTime())
      .map(item => ({
        dateTime: item.dateTime,
        value: item[parameter] || null,
      }));
  }

  async getDateRangeData(startDate: string, endDate: string): Promise<AirQuality[]> {
    return this.jsonStorage.findByDateRange(new Date(startDate), new Date(endDate));
  }

  private parseDateTime(dateTimeStr: string): Date | null {
    try {
      const [datePart, timePart] = dateTimeStr.split(' ');
      const [day, month, year] = datePart.split('/');
      const [hour, minute, second] = timePart.split('.');
      
      return new Date(
        parseInt(year),
        parseInt(month) - 1,
        parseInt(day),
        parseInt(hour),
        parseInt(minute),
        parseInt(second)
      );
    } catch (error) {
      return null;
    }
  }

  private parseFloat(value: string): number | null {
    if (!value || value === '-200' || value.trim() === '') return null;
    const normalizedValue = value.replace(',', '.');
    const parsed = parseFloat(normalizedValue);
    return isNaN(parsed) ? null : parsed;
  }

  private parseInt(value: string): number | null {
    if (!value || value === '-200' || value.trim() === '') return null;
    const parsed = parseInt(value);
    return isNaN(parsed) ? null : parsed;
  }
}
