
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { proceduredetail } from './entities/procedure-detail.entity';
import { proceduredetailService } from './procedure-detail.service';
import { proceduredetailController } from './procedure-detail.controller';

@Module({
  imports: [TypeOrmModule.forFeature([proceduredetail])],
  controllers: [proceduredetailController],
  providers: [proceduredetailService],
})
export class proceduredetailModule {}
