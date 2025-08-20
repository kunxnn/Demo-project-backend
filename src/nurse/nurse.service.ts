import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

import { Nurse } from './entities/nurse.entity';
import { CreateNurseDto } from './dto/create-nurse.dto';

//get code error
import { InternalServerErrorException } from '@nestjs/common/exceptions/internal-server-error.exception';
import { HttpStatus } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';


@Injectable()
export class NurseService {
  constructor(
    @InjectRepository(Nurse)
    private nurseRepo: Repository<Nurse>,
  ) { }

  findAll() {
    return this.nurseRepo.find({ where: { type: "nurse" } });
  }

  async findNursebyid(nurse_id: number) {
    const nurse = await this.nurseRepo.findOneBy({ nurse_id: nurse_id });
    if (nurse) {
      const { nurse_password, ...dataNursewithoutpassword } = nurse;
      return dataNursewithoutpassword;
    }
    return null;
  }

  async findByUsername(nurse_username: string): Promise<Nurse | null> {
    return this.nurseRepo.findOne({ where: { nurse_username } });
  }

  async create(CreateNurseDto: CreateNurseDto) {
    try {
      const hashedPassword = await bcrypt.hash(CreateNurseDto.nurse_password, 10);
      const nurse = this.nurseRepo.create({
        ...CreateNurseDto,
        nurse_password: hashedPassword,
      });

      const newrecordnurse = this.nurseRepo.save(nurse)
      if (!newrecordnurse) {
        throw new InternalServerErrorException('ไม่สามารถเพิ่มข้อมูลพยาบาลได้');
      }

      return {
        code: HttpStatus.CREATED,
        status: "success",
        message: 'เพิ่มพยาบาลสำเร็จ',
        // data: newrecordnurse,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        status: "error",
        message: 'เกิดข้อผิดพลาดในการเพิ่มข้อมูลพยาบาล',
        error: error.message,
      });
    }
  }


  async update(nurse_id: number, data: Partial<Nurse>) {
    try {
      const nurse = await this.nurseRepo.findOneBy({ nurse_id });

      if (!nurse) {
        return {
          success: NotFoundException,
          message: 'ไม่พบพยาบาล',
        };
      }

      if (data.nurse_password) {
        const salt = await bcrypt.genSalt();
        data.nurse_password = await bcrypt.hash(data.nurse_password, salt);
      } else {
        data.nurse_password = nurse.nurse_password;
      } 

      await this.nurseRepo.update(nurse_id, data);

      return {
        code: HttpStatus.OK,
        status: 'success',
        message: 'อัปเดตข้อมูลพยาบาลสำเร็จ !!',
      };
    } catch (error) {
      console.error(error);
      return {
        success: false,
        message: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล',
      };
    }
  }

  delete(id: number) {
    return this.nurseRepo.delete(id);
  }

  async remove(nurse_id: number) {
    const result = await this.nurseRepo.delete(nurse_id);
    if (result.affected && result.affected > 0) {
      return {
        code: HttpStatus.OK,
        status: 'success',
        message: 'ลบสำเร็จ !!',
      }
    } else {
      return {
        code: HttpStatus.NOT_FOUND,
        status: 'error',
        message: 'ไม่พบผู้ใช้งานที่ต้องการลบ',
      };
    }
  }

  async register(data: CreateNurseDto) {
    // 1. hash password ก่อน
    const hashedPassword = await bcrypt.hash(data.nurse_password, 10);

    // 2. แทนที่ password เดิมด้วย hashed
    const nurse = this.nurseRepo.create({
      ...data,
      nurse_password: hashedPassword,
    });

    // 3. บันทึกข้อมูล
    return this.nurseRepo.save(nurse);
  }


}
