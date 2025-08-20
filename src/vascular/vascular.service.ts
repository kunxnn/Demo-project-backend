
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { vascular } from './entities/vascular.entity';
import { Repository } from 'typeorm';

@Injectable()
export class vascularService {
  constructor(
    @InjectRepository(vascular)
    private rightRepository: Repository<vascular>,
  ) {}

  async findAll(): Promise<vascular[]> {
    return await this.rightRepository.find();
  }
}
