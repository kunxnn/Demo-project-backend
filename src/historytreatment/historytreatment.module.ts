import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { historytreatment } from './entities/historytreatment.entity';
import { historytreatmentService } from './historytreatment.service';
import { historytreatmentController } from './historytreatment.controller';
import { proceduredetail } from '../procedure-detail/entities/procedure-detail.entity';
import { vascularside } from '../vascular-side/entities/vascular-side.entity';
import { vascularsubsideoptions } from '../vascular-subsideoptions/entities/vascular-subsideoptions.entity';

@Module({
  imports: [TypeOrmModule.forFeature([historytreatment,proceduredetail,vascularside,vascularsubsideoptions])],
  providers: [historytreatmentService],
  controllers: [historytreatmentController],
  exports: [historytreatmentService],
})
export class historytreatmentModule {}
