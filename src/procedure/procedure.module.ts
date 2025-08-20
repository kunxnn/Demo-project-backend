import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { procedure } from './entities/procedure.entity';
import { procedureService } from './procedure.service';
import { procedureController } from './procedure.controller';

@Module({
  imports: [TypeOrmModule.forFeature([procedure])],
  controllers: [procedureController],
  providers: [procedureService],
})
export class procedureModule {}
