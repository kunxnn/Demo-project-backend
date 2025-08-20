import { Controller, Get, Post, Patch, Delete, Param, Body } from '@nestjs/common';
import { historytreatmentService } from './historytreatment.service';
import { CreatehistorytreatmentDto } from './dto/create-historytreatment.dto';
import { UpdatehistorytreatmentDto } from './dto/update-historytreatment.dto';

@Controller('historytreatment')
export class historytreatmentController {
  constructor(
    private readonly historytreatmentService: historytreatmentService
  ) { }

  @Post()
  create(@Body() CreatehistorytreatmentDto: CreatehistorytreatmentDto) {
    return this.historytreatmentService.create(CreatehistorytreatmentDto);
  }

  @Get()
  findAll() {
    return this.historytreatmentService.findAll();
  }

  @Get('patient/:patient_id') //ดึงประวัติการรักษาของผู้ป่วยแต่ละคน
  findOneBypatientid(@Param('patient_id') patient_id: number) {
    return this.historytreatmentService.findhistorytreatmentByPatientId(patient_id);
  }

  @Get('detail/:history_id') //การแก้ข้อมูลประวัติการรักษาของแต่ละอันหรือการดูรายละเอียด
  findOneByhistoryid(@Param('history_id') history_id: number) {
    return this.historytreatmentService.findhistorytreatmentByhistoryid(history_id);
  }

  @Get('view/:history_id') //การดูรายละเอียด
  findhistorytreatmentByhistoryid_queue(@Param('history_id') history_id: number) {
    return this.historytreatmentService.findhistorytreatmentByhistoryid_queue(history_id);
  }


  @Patch(':history_id')
  update(
    @Param('history_id') history_id: number,
    @Body() UpdatehistorytreatmentDto: UpdatehistorytreatmentDto
  ) {
    return this.historytreatmentService.update(+history_id, UpdatehistorytreatmentDto);
  }

  @Delete(':history_id')
  remove(@Param('history_id') history_id: number) {
    return this.historytreatmentService.remove(history_id);
  }


}
