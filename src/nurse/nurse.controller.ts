import { Controller, Get, Post, Put, Delete, Param, Body } from '@nestjs/common';
import { NurseService } from './nurse.service';
import { Nurse } from './entities/nurse.entity';
import { CreateNurseDto } from './dto/create-nurse.dto';

@Controller('nurse')
export class NurseController {
  constructor(
    private readonly nurseService: NurseService
  ) { }

  @Get()
  findAll() {
    return this.nurseService.findAll();
  }

    @Get(':nurse_id')
    findNurseByid(@Param('nurse_id') nurse_id: string) {
      return this.nurseService.findNursebyid(+nurse_id);
    }

  // @Post()
  // create(@Body() data: Partial<Nurse>) {
  //   return this.nurseService.create(data);

    @Post()
    create(@Body() CreateNurseDto: CreateNurseDto) {
      return this.nurseService.create(CreateNurseDto);
    }

    @Put(':nurse_id')
    update(@Param('nurse_id') nurse_id: string, @Body() CreateNurseDto: Partial<CreateNurseDto>) {
      return this.nurseService.update(+nurse_id, CreateNurseDto);
    }

    @Delete(':nurse_id')
    delete (@Param('nurse_id') nurse_id: string) {
      return this.nurseService.remove(+nurse_id);
    }
  }
