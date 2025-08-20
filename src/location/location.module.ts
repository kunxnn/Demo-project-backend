import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';

import { Province } from './entities/province.entity';
import { District } from './entities/district.entity';
import { Subdistrict } from './entities/subdistrict.entity';

import { LocationService } from './location.service';
import { LocationController } from './location.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([Province, District, Subdistrict]),
  ],
  providers: [LocationService],
  controllers: [LocationController],
})
export class LocationModule {}
