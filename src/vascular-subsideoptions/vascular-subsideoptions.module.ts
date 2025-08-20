import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { vascularsubsideoptions } from './entities/vascular-subsideoptions.entity';
import { vascularsubsideoptionsService } from './vascular-subsideoptions.service';
import { vascularsubsideoptionsController } from './vascular-subsideoptions.controller';

@Module({
  imports: [TypeOrmModule.forFeature([vascularsubsideoptions])],
  controllers: [vascularsubsideoptionsController],
  providers: [vascularsubsideoptionsService],
})
export class vascularsubsideoptionsModule {}
