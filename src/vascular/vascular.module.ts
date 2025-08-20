import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { vascular } from './entities/vascular.entity';
import { vascularService } from './vascular.service';
import { vascularController } from './vascular.controller';

@Module({
  imports: [TypeOrmModule.forFeature([vascular])],
  controllers: [vascularController],
  providers: [vascularService],
})
export class vascularModule {}
