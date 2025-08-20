import { Injectable } from '@nestjs/common';
import { CreatePatientDto } from './dto/create-patient.dto';
import { UpdatePatientDto } from './dto/update-patient.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Patient } from './entities/patient.entity';
import { InternalServerErrorException } from '@nestjs/common/exceptions/internal-server-error.exception';
import { HttpStatus } from '@nestjs/common';


import { DataSource } from 'typeorm'; //ใช้สำหรับ raw query 
@Injectable()
export class PatientService {
  constructor(
    @InjectRepository(Patient)
    private PatientRepo: Repository<Patient>,
    private dataSource: DataSource
  ) { }

  async create(createPatientDto: CreatePatientDto) {
    try {
      const data = this.PatientRepo.create(createPatientDto); //ตัวแปร ที่รับค่ามาจาก request body ฝั่งหน้าบ้าน
      const newuser = await this.PatientRepo.save(data);
      if (!newuser) {
        throw new InternalServerErrorException('ไม่สามารถเพิ่มข้อมูลผู้ป่วยได้');
      }

      return {
        code: HttpStatus.CREATED,
        status: "success",
        message: 'เพิ่มข้อมูลผู้ป่วยสำเร็จ',
        data: newuser,
      };
    } catch (error) {
      throw new InternalServerErrorException({
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        status: "error",
        message: 'เกิดข้อผิดพลาดในการเพิ่มข้อมูลผู้ป่วย',
        error: error.message,
      });
    }
  }

  async findAll() {
    const sql = `
      SELECT tb_patient.*,
      tb_sis.name_sis,
      (select name_th from th_province where province_id = tb_patient.province_id) province_name, 
      (select name_th from th_district where district_id = tb_patient.district_id) district_name, 
      (select name_th from th_subdistrict where subdistrict_id = tb_patient.subdistrict_id) subdistrict_name, 
      (select zipcode from th_subdistrict where subdistrict_id =tb_patient.subdistrict_id) zipcode 
      FROM tb_patient 
      LEFT JOIN tb_sis
      ON tb_patient.patient_sis = tb_sis.sis_id
      order by 
      patient_id ASC
    `;

    const result = await this.dataSource.query(sql);
    return result;
  }

  async findOne(patient_id: number): Promise<Patient | null> {
    return await this.PatientRepo.findOne({
      where: { patient_id },
    });
  }

  async update(patient_id: number, updateUserDto: UpdatePatientDto) {
    try {
      const patient = await this.PatientRepo.findOne({ where: { patient_id } });

      if (!patient) {
        return {
          code: 404,
          message: 'ไม่พบผู้ใช้งาน',
          data: null,
        };
      }

      Object.assign(patient, updateUserDto);
      const updatedPatient = await this.PatientRepo.save(patient);

      return {
        code: 201,
        message: 'อัพเดทข้อมูลผู้ป่วยสำเร็จ !',
        data: updatedPatient,
      };
    } catch (error) {
      return {
        code: 500,
        message: 'เกิดข้อผิดพลาดในการอัพเดทข้อมูลผู้ป่วย',
      };
    }
  }

  async remove(id: number) {
    const result = await this.PatientRepo.delete(id);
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

  async findPatientsNotInQueue() {
    const sql = `
      SELECT 
    tb_patient.patient_id,
    tb_patient.patient_title,
    tb_patient.patient_firstname,
    tb_patient.patient_lastname
FROM tb_patient
LEFT JOIN queue
    ON queue.patient_id = tb_patient.patient_id
WHERE queue.patient_id IS NULL
    `;

    const result = await this.dataSource.query(sql);
    // console.log(result);
    return result;
  }
}

