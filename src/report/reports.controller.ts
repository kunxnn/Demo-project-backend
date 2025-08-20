import { Controller, Get, Body, Post, Res } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { Response } from 'express';

@Controller('report')
export class ReportsController {
  constructor(private readonly reportService: ReportsService) { }

  @Post('yearmonth') //Api ดึงจำนวนเพศ IPD OPD ข้อมูลกราฟและคลินิก ข้อมูลหัตการ และ Vascular ตามเดือนและปี
  async getReport(@Body() body: { month: string; year: string }) {
    const { month, year } = body;
    return this.reportService.getReport(month, year);
  }

  @Post('export-excel')
  async exportExcel(
    @Body() filter: { month: string; year: string },
    @Res() res: Response,
  ) {
    const { month, year } = filter;

    const workbook = await this.reportService.generateExcelReport(month, year);

    res.setHeader(
      'Content-Type',
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    );
    res.setHeader(
      'Content-Disposition',
      `attachment; filename=report_${year}_${month}.xlsx`,
    );

    await workbook.xlsx.write(res);
    res.end();
  }


}
