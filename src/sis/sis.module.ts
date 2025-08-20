// src/rights/right.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Sis } from './entities/sis.entity';
import { SisService } from './sis.service';
import { SisController } from './sis.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Sis])],
  controllers: [SisController],
  providers: [SisService],
})
export class SisModule {}
