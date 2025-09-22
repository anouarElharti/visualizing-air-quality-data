import { Controller, Get, Post, Query, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiQuery, ApiBody, ApiResponse } from '@nestjs/swagger';
import { AirQualityService } from './air-quality.service';

@ApiTags('air-quality')
@Controller('air-quality')
export class AirQualityController {
  constructor(private readonly airQualityService: AirQualityService) {}

  @Post('ingest')
  @ApiOperation({ summary: 'Ingest air quality data from CSV or XLSX file' })
  @ApiBody({ 
    description: 'File path to CSV or XLSX data file',
    schema: {
      type: 'object',
      properties: {
        filePath: {
          type: 'string',
          example: 'C:/path/to/AirQualityUCI.csv'
        }
      }
    }
  })
  @ApiResponse({ status: 200, description: 'Data successfully ingested' })
  async ingestData(@Body() body: { filePath: string }) {
    return this.airQualityService.ingestData(body.filePath);
  }

  @Get('timeseries')
  @ApiOperation({ summary: 'Get time series data for a specific parameter' })
  @ApiQuery({ name: 'parameter', description: 'Parameter to retrieve (co, c6h6, nox, etc.)', example: 'co' })
  @ApiQuery({ name: 'startDate', required: false, description: 'Start date (ISO format)', example: '2004-03-10' })
  @ApiQuery({ name: 'endDate', required: false, description: 'End date (ISO format)', example: '2004-04-10' })
  @ApiResponse({ status: 200, description: 'Time series data retrieved successfully' })
  async getTimeSeriesData(
    @Query('parameter') parameter: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.airQualityService.getTimeSeriesData(parameter, startDate, endDate);
  }

  @Get('parameter')
  @ApiOperation({ summary: 'Get all data for a specific parameter' })
  @ApiQuery({ name: 'parameter', description: 'Parameter to retrieve', example: 'c6h6' })
  @ApiResponse({ status: 200, description: 'Parameter data retrieved successfully' })
  async getParameterData(@Query('parameter') parameter: string) {
    return this.airQualityService.getParameterData(parameter);
  }

  @Get('daterange')
  @ApiOperation({ summary: 'Get all data within a specific date range' })
  @ApiQuery({ name: 'startDate', description: 'Start date (ISO format)', example: '2004-03-10' })
  @ApiQuery({ name: 'endDate', description: 'End date (ISO format)', example: '2004-04-10' })
  @ApiResponse({ status: 200, description: 'Date range data retrieved successfully' })
  async getDateRangeData(
    @Query('startDate') startDate: string,
    @Query('endDate') endDate: string,
  ) {
    return this.airQualityService.getDateRangeData(startDate, endDate);
  }
}
