import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { respiration } from './entities/respiration.entity';
import { respirationService } from './respiration.service';
import { respirationController } from './respiration.controller';

@Module({
  imports: [TypeOrmModule.forFeature([respiration])],
  controllers: [respirationController],
  providers: [respirationService],
})
export class respirationModule {}
