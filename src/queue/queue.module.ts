import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TreatmentStageEntity } from './entities/treatment_stage.entity';
import { QueueEntity } from './entities/queue.entity';
import { QueueService } from './queue.service';
import { QueueController } from './queue.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TreatmentStageEntity,QueueEntity])],
  controllers: [QueueController],
  providers: [QueueService],
})
export class QueueModule {}
