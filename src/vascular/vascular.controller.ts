
import { Controller, Get } from '@nestjs/common';
import { vascularService } from './vascular.service';
import { vascular } from './entities/vascular.entity';

@Controller('vascular')
export class vascularController {
  constructor(private readonly vascularService: vascularService) {}

  @Get()
  findAll(): Promise<vascular[]> {
    return this.vascularService.findAll();
  }
}
