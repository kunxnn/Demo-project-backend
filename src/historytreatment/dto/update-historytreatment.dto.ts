import { PartialType } from '@nestjs/mapped-types';
import { CreatehistorytreatmentDto } from './create-historytreatment.dto';

export class UpdatehistorytreatmentDto extends PartialType(CreatehistorytreatmentDto) {}
