import { Module } from '@nestjs/common';
import { ReportsService } from './reports.service';
import { ReportsController } from './reports.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Patient } from '../patient/entities/patient.entity';
import { historytreatment } from '../historytreatment/entities/historytreatment.entity';
import { proceduredetail } from '../procedure-detail/entities/procedure-detail.entity';
import { vascularside } from '../vascular-side/entities/vascular-side.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Patient,historytreatment,proceduredetail,vascularside])],
  providers: [ReportsService],
  controllers: [ReportsController],
})
export class ReportsModule {}
