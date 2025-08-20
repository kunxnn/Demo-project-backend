
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Ward } from './entities/ward.entity';
import { Repository } from 'typeorm';

@Injectable()
export class WardService {
  constructor(
    @InjectRepository(Ward)
    private rightRepository: Repository<Ward>,
  ) {}

  async findAll(): Promise<Ward[]> {
    return await this.rightRepository.find();
  }
}
