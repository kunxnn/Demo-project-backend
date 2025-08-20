
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { respiration } from './entities/respiration.entity';
import { Repository } from 'typeorm';

@Injectable()
export class respirationService {
  constructor(
    @InjectRepository(respiration)
    private rightRepository: Repository<respiration>,
  ) {}

  async findAll(): Promise<respiration[]> {
    return await this.rightRepository.find();
  }
}
