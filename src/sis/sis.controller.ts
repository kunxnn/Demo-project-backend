// src/rights/right.controller.ts
import { Controller, Get } from '@nestjs/common';
import { SisService } from './sis.service';
import { Sis } from './entities/sis.entity';

@Controller('sis')
export class SisController {
  constructor(private readonly SisService: SisService) {}

  @Get()
  findAll(): Promise<Sis[]> {
    return this.SisService.findAll();
  }
}
