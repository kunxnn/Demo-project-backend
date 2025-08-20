import { PartialType } from '@nestjs/mapped-types';
import { Createqueue } from './queue.dto';

export class UpdatehistorytreatmentDto extends PartialType(Createqueue) {}
