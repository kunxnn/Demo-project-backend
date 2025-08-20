import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Nurse } from './entities/nurse.entity';
import { NurseService } from './nurse.service';
import { NurseController } from './nurse.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Nurse])],
  providers: [NurseService],
  controllers: [NurseController],
  exports: [NurseService],
})
export class NurseModule {}
