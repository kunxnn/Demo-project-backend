import { ConsoleLogger, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { historytreatment } from './entities/historytreatment.entity';
import { proceduredetail } from '../procedure-detail/entities/procedure-detail.entity';
import { vascularside } from '../vascular-side/entities/vascular-side.entity';
import { vascularsubsideoptions } from '../vascular-subsideoptions/entities/vascular-subsideoptions.entity';
import { CreatehistorytreatmentDto } from './dto/create-historytreatment.dto';
import { UpdatehistorytreatmentDto } from './dto/update-historytreatment.dto';

//get code error
import { NotFoundException } from '@nestjs/common';
import { InternalServerErrorException } from '@nestjs/common/exceptions/internal-server-error.exception';
import { HttpStatus } from '@nestjs/common';



import { DataSource } from 'typeorm';
@Injectable()
export class historytreatmentService {
  constructor(
    @InjectRepository(historytreatment)
    private historytreatmentRepo: Repository<historytreatment>,

    @InjectRepository(proceduredetail)
    private procedureDetailRepo: Repository<proceduredetail>,

    @InjectRepository(vascularside)
    private vascularsideRepo: Repository<vascularside>,

    @InjectRepository(vascularsubsideoptions)
    private vascularsubsideoptionsRepo: Repository<vascularsubsideoptions>,

    private dataSource: DataSource

  ) { }

  findAll() {
    return this.historytreatmentRepo.find();
  }

  async findhistorytreatmentByPatientId(patient_id: number) {
    const query = `
    SELECT 
      tb_ward.ward_name,
      tb_historytreatment.*,
      tb_detail_procedure.*,
      tb_respiration.name_respiration,
      tb_procedure.id AS procedure_id,
      tb_procedure.name_procedure,
      tb_vascular_sides.side_name,
      tb_vascular.name_vascular,
      tb_vascular_subsideoptions.suboption_name
    FROM tb_historytreatment
    LEFT JOIN tb_patient ON tb_historytreatment.patient_id_history = tb_patient.patient_id
    LEFT JOIN tb_ward ON tb_historytreatment.Ward = tb_ward.ward_id
    LEFT JOIN tb_respiration ON tb_historytreatment.respiration = tb_respiration.id
    LEFT JOIN tb_detail_procedure ON tb_historytreatment.history_id = tb_detail_procedure.history_id_detailpro
    LEFT JOIN tb_procedure ON tb_detail_procedure.procedure_id = tb_procedure.id
    LEFT JOIN tb_vascular_sides ON tb_historytreatment.history_id = tb_vascular_sides.history_id_vasside
    LEFT JOIN tb_vascular ON tb_vascular_sides.vascular_id_sides = tb_vascular.vascular_id
    LEFT JOIN tb_vascular_subsideoptions ON tb_vascular_sides.sides_id = tb_vascular_subsideoptions.sides_id
    WHERE tb_historytreatment.patient_id_history = ?
      AND tb_detail_procedure.procedure_id IS NOT NULL
  `;

    return await this.dataSource.query(query, [patient_id]);
  }


  async findhistorytreatmentByhistoryid(history_id: number) {
    const query = `
    SELECT 
  tb_ward.ward_name,
  tb_historytreatment.*,
  tb_detail_procedure.*,
  tb_procedure.id AS procedure_id,
  tb_procedure.name_procedure,
  tb_vascular_sides.side_name,
  tb_vascular.vascular_id,
  tb_vascular.name_vascular,
  tb_vascular_subsideoptions.suboption_name
  FROM
  tb_historytreatment
  LEFT JOIN
  tb_patient ON tb_historytreatment.patient_id_history = tb_patient.patient_id
  LEFT JOIN
  tb_ward ON tb_historytreatment.Ward = tb_ward.ward_id
  LEFT JOIN
  tb_detail_procedure ON tb_historytreatment.history_id = tb_detail_procedure.history_id_detailpro
  LEFT JOIN 
  tb_procedure ON tb_detail_procedure.procedure_id = tb_procedure.id
  LEFT JOIN
  tb_vascular_sides ON tb_historytreatment.history_id = tb_vascular_sides.history_id_vasside
  LEFT JOIN
  tb_vascular ON tb_vascular_sides.vascular_id_sides = tb_vascular.vascular_id
  LEFT JOIN
  tb_vascular_subsideoptions ON tb_vascular_sides.sides_id = tb_vascular_subsideoptions.sides_id
  WHERE  
  tb_historytreatment.history_id = ?
  `;

    const result = await this.dataSource.query(query, [history_id]);
    return result[0]
  }

  async findhistorytreatmentByhistoryid_queue(history_id: number) {
    const query = `
    SELECT 
  tb_ward.ward_name,
  tb_patient.*,
   tb_respiration.name_respiration,
  tb_historytreatment.*,
  tb_detail_procedure.*,
  tb_procedure.id AS procedure_id,
  tb_procedure.name_procedure,
  tb_vascular_sides.side_name,
  tb_vascular.vascular_id,
  tb_vascular.name_vascular,
  tb_vascular_subsideoptions.suboption_name
  FROM
  tb_historytreatment
  LEFT JOIN
  tb_patient ON tb_historytreatment.patient_id_history = tb_patient.patient_id
  LEFT JOIN
  tb_ward ON tb_historytreatment.Ward = tb_ward.ward_id
  LEFT JOIN
  tb_detail_procedure ON tb_historytreatment.history_id = tb_detail_procedure.history_id_detailpro
  LEFT JOIN 
  tb_procedure ON tb_detail_procedure.procedure_id = tb_procedure.id
  LEFT JOIN
  tb_vascular_sides ON tb_historytreatment.history_id = tb_vascular_sides.history_id_vasside
  LEFT JOIN
  tb_vascular ON tb_vascular_sides.vascular_id_sides = tb_vascular.vascular_id
  LEFT JOIN
  tb_vascular_subsideoptions ON tb_vascular_sides.sides_id = tb_vascular_subsideoptions.sides_id
  LEFT JOIN 
  tb_respiration ON tb_historytreatment.respiration = tb_respiration.id
  WHERE  
  tb_historytreatment.history_id = ?
  `;

    const result = await this.dataSource.query(query, [history_id]);
    return result[0]
  }

  async create(CreatehistorytreatmentDto: CreatehistorytreatmentDto) {

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();
    try {
      const history = this.historytreatmentRepo.create(CreatehistorytreatmentDto);

      const savedHistory = await queryRunner.manager.save(history);

      if (!savedHistory || !savedHistory.history_id) {
        throw new InternalServerErrorException('ไม่สามารถเพิ่มข้อมูลประวัติการรักษาได้');
      }

      const procedureDetail = this.procedureDetailRepo.create({ //กำหนด ค่าที่จะบันทึกใน procedure_detail
        history_id_detailpro: savedHistory.history_id,
        patient_id_detailpro: CreatehistorytreatmentDto.patient_id_history,
        procedure_id: CreatehistorytreatmentDto.procedure_id,
        bleed: CreatehistorytreatmentDto.bleed,
        LeftRight: CreatehistorytreatmentDto.LeftRight,
        internalijulavein: CreatehistorytreatmentDto.internalijulavein,
        DBLPerm: CreatehistorytreatmentDto.DBLPerm,
      });

      const vascularside = this.vascularsideRepo.create({
        history_id_vasside: savedHistory.history_id,
        patient_id_vasside: CreatehistorytreatmentDto.patient_id_history,
        vascular_id_sides: CreatehistorytreatmentDto.vascular_id_sides,
        side_name: CreatehistorytreatmentDto.side_name,
      });

      const savedVascularSide = await queryRunner.manager.save(vascularside);

      const vascularsubsideoptions = this.vascularsubsideoptionsRepo.create({
        history_id_subsideoptions: savedHistory.history_id,
        patient_id_subsideoptions: CreatehistorytreatmentDto.patient_id_history,
        sides_id: savedVascularSide.sides_id,
        suboption_name: CreatehistorytreatmentDto.suboption_name,
      });

      await queryRunner.manager.save([procedureDetail, vascularsubsideoptions]);
      await queryRunner.commitTransaction();

      return {
        code: HttpStatus.CREATED,
        status: "success",
        message: 'เพิ่มข้อมูลประวัติการรักษาสำเร็จ !!',
      };

    } catch (error) {
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException({
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        status: "error",
        message: 'เกิดข้อผิดพลาดในการเพิ่มข้อมูลประวัติการรักษา',
        error: error.message,
      });
    } finally {
      await queryRunner.release();
    }
  }


  async update(history_id: number, UpdatehistorytreatmentDto: UpdatehistorytreatmentDto): Promise<any> {
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const existingHistory = await this.historytreatmentRepo.findOneBy({ history_id });
      const existingProcedureDetail = await this.procedureDetailRepo.findOne({ where: { history_id_detailpro: history_id } });
      const existingVascularside = await this.vascularsideRepo.findOne({ where: { history_id_vasside: history_id } });
      const existingVascularsubside_option = await this.vascularsubsideoptionsRepo.findOne({ where: { history_id_subsideoptions: history_id } });

      if (!existingHistory || !existingProcedureDetail || !existingVascularside || !existingVascularsubside_option) {
        throw new NotFoundException('ไม่พบข้อมูลประวัติการรักษา');
      }

      // console.log("Newdata vascularside", UpdatehistorytreatmentDto)
      // console.log("old data vascularside", existingVascularside)

      // console.log(existingVascularsubside_option)

      Object.assign(existingHistory, UpdatehistorytreatmentDto);
      Object.assign(existingProcedureDetail, UpdatehistorytreatmentDto);
      Object.assign(existingVascularside, UpdatehistorytreatmentDto);
      Object.assign(existingVascularsubside_option, UpdatehistorytreatmentDto);

      await queryRunner.manager.save([existingHistory, existingProcedureDetail, existingVascularside, existingVascularsubside_option]);

      await queryRunner.commitTransaction();
      return {
        code: HttpStatus.OK,
        status: 'success',
        message: 'อัปเดตข้อมูลประวัติการรักษาสำเร็จ !!',
      };
    } catch (error) {
      console.error(error);
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException({
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        status: 'error',
        message: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูลประวัติการรักษา',
        error: error.message,
      });
    } finally {
      await queryRunner.release();
    }
  }


  async remove(history_id: number) {
    // console.log(history_id)
    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      //ลบตารางคีรองก่อน
      await queryRunner.query(`DELETE FROM tb_vascular_subsideoptions WHERE history_id_subsideoptions = ?`, [history_id]);
      await queryRunner.query(`DELETE FROM tb_vascular_sides WHERE history_id_vasside = ?`, [history_id]);
      await queryRunner.query(`DELETE FROM tb_detail_procedure WHERE history_id_detailpro = ?`, [history_id]);

      // แล้วค่อยลบ หลัก
      await queryRunner.query(`DELETE FROM tb_historytreatment WHERE history_id = ?`, [history_id]);


      await queryRunner.commitTransaction();
      return {
        code: HttpStatus.OK,
        status: 'success',
        message: 'ลบสำเร็จ !!',
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      console.error(err);
      return {
        code: HttpStatus.INTERNAL_SERVER_ERROR,
        status: 'error',
        message: 'เกิดข้อผิดพลาดในการลบข้อมูล',
      };
    } finally {
      await queryRunner.release();
    }
  }



  // async register(data: RegisterNurseDto) {
  //   // 1. hash password ก่อน
  //   const hashedPassword = await bcrypt.hash(data.nurse_password, 10);

  //   // 2. แทนที่ password เดิมด้วย hashed
  //   const nurse = this.nurseRepo.create({
  //     ...data,
  //     nurse_password: hashedPassword,
  //   });

  //   // 3. บันทึกข้อมูล
  //   return this.nurseRepo.save(nurse);
  // }
}
