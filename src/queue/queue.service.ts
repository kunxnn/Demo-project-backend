import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TreatmentStageEntity } from './entities/treatment_stage.entity';

import { Repository } from 'typeorm';
import { Createtreatmentstage } from './dto/treatment_stage.dto';

import { Createqueue } from './dto/queue.dto';
import { QueueEntity } from './entities/queue.entity';

import { InternalServerErrorException } from '@nestjs/common/exceptions/internal-server-error.exception';
import { HttpStatus } from '@nestjs/common';
import { NotFoundException } from '@nestjs/common';
@Injectable()
export class QueueService {
    constructor(
        @InjectRepository(TreatmentStageEntity)
        private TreatmentStageRepository: Repository<TreatmentStageEntity>,

        @InjectRepository(QueueEntity)
        private QueueRepository: Repository<QueueEntity>,
    ) { }

    async findAll() {
        return this.TreatmentStageRepository.find({});
    }

    async findstagebyOne(stage_id: number) {
        return this.TreatmentStageRepository.findOne({ where: { stage_id: stage_id } });
    }

    async create(data: Createtreatmentstage) {
        try {
            const newtreatmentstage = this.TreatmentStageRepository.create(data);
            await this.TreatmentStageRepository.save(newtreatmentstage);
            return {
                code: HttpStatus.CREATED,
                status: "success",
                message: 'เพิ่มขั้นตอนการรักษาสำเร็จ',
            };
        } catch (error) {
            throw new InternalServerErrorException({
                code: HttpStatus.INTERNAL_SERVER_ERROR,
                status: "error",
                message: 'เกิดข้อผิดพลาดในการเพิ่มข้อมูลขั้นตอนการรักษา',
                error: error.message,
            });
        }
    }


    async updatetreatmentstage(stage_id: number, data: Partial<TreatmentStageEntity>) {
        try {
            const TreatmentStage = await this.TreatmentStageRepository.findOneBy({ stage_id });

            if (!TreatmentStage) {
                return {
                    success: NotFoundException,
                    message: 'ไม่พบข้อมูลขั้นตอนรักษา',
                };
            }

            await this.TreatmentStageRepository.update(stage_id, data);

            return {
                code: HttpStatus.OK,
                status: 'success',
                message: 'อัปเดตข้อมูลขั้นตอนการรักษาสำเร็จ !!',
            };
        } catch (error) {
            console.error(error);
            return {
                success: false,
                message: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูล',
            };
        }
    }

    async detele(stage_id: number) {
        const result = await this.TreatmentStageRepository.delete(stage_id);
        if (result.affected && result.affected > 0) {
            return {
                code: HttpStatus.OK,
                status: 'success',
                message: 'ลบขั้นตอนการรักษาสำเร็จ !!',
            }
        } else {
            return {
                code: HttpStatus.NOT_FOUND,
                status: 'error',
                message: 'ไม่พบขั้นตอนการรักษาที่ต้องการลบ',
            };
        }
    }

    async create_queue(data: Createqueue) {
        try {
            const newqueue = this.QueueRepository.create({
                bed_number: data.bed_number,
                patient: { patient_id: data.patient_id },
                stage: { stage_id: data.stage_id },
                status: data.status,
            });
            await this.QueueRepository.save(newqueue);
            return {
                code: HttpStatus.CREATED,
                status: "success",
                message: 'เพิ่มคิวสำเร็จ !!',
            };
        } catch (error) {
            throw new InternalServerErrorException({
                code: HttpStatus.INTERNAL_SERVER_ERROR,
                status: "error",
                message: 'เกิดข้อผิดพลาดในการเพิ่มคิว',
                error: error.message,
            });
        }
    }

    async updatequeue(queue_id: number, data: Partial<QueueEntity>) {
        // console.log(stage_id, data);
        try {
            const Queuefound = await this.QueueRepository.findOneBy({ queue_id });

            if (!Queuefound) {
                return {
                    success: NotFoundException,
                    message: 'ไม่พบข้อมูลคิว',
                };
            }

            await this.QueueRepository.update(queue_id, data);

            return {
                code: HttpStatus.OK,
                status: 'success',
                message: 'อัปเดตข้อมูลคิวสำเร็จ !!',
            };
        } catch (error) {
            console.error(error);
            return {
                success: false,
                message: 'เกิดข้อผิดพลาดในการอัปเดตข้อมูลคิว',
            };
        }
    }

    async findAllqueue() {
        const queues = await this.QueueRepository.find({
            relations: ['patient', 'stage', 'history_treatment'],
            select: {
                queue_id: true,
                bed_number: true,
                status: true,
                status_show_display: true,
                updated_at: true,
                patient: {
                    patient_HN: true,
                    patient_id: true,
                    patient_title: true,
                    patient_firstname: true,
                    patient_lastname: true,
                },
                stage: {
                    stage_id: true,
                    stage_name: true,
                    description: true,
                },
                history_treatment: {
                    history_id: true,
                }
            },
            // where: [
            //     { status: 'waiting' },
            //     { status: 'in_progress' }
            // ],
        });

        return queues.map(queue => ({
            ...queue,
            hasHistory: !!queue.history_treatment
        }));
    }

    async findAllhistoryqueue() {
        const queues = await this.QueueRepository.find({
            relations: ['patient', 'stage', 'history_treatment'],
            select: {
                queue_id: true,
                bed_number: true,
                status: true,

                status_show_display: true,
                patient: {
                    patient_HN: true,
                    patient_id: true,
                    patient_title: true,
                    patient_firstname: true,
                    patient_lastname: true,
                },
                stage: {
                    stage_id: true,
                    stage_name: true,
                    description: true,
                },
                history_treatment: {
                    history_id: true,
                }
            },
            where: [
                { status: 'done' },
            ],
        });

        return queues.map(queue => ({
            ...queue,
            hasHistory: !!queue.history_treatment
        }));
    }

    async findByHistoryId(history_id: number) {
        const queue = await this.QueueRepository.findOne({
            where: { history_treatment: { history_id } },
            relations: ['patient', 'stage', 'history_treatment'],
            select: {
                queue_id: true,
                bed_number: true,
                status: true,
                status_show_display: true,
                updated_at: true,
                patient: {
                    patient_HN: true,
                    patient_id: true,
                    patient_title: true,
                    patient_firstname: true,
                    patient_lastname: true,
                    patient_gender: true,
                    patient_age: true,
                },
                history_treatment: {
                    history_id: true,
                }
            },
        });

        return queue;
    }

    async showQueue() {
        const queues = await this.QueueRepository.find({
            relations: ['patient', 'stage', 'history_treatment'],
            select: {
                queue_id: true,
                bed_number: true,
                status: true,
                status_show_display: true,
                updated_at: true,
                patient: {
                    patient_HN: true,
                    patient_id: true,
                    patient_title: true,
                    patient_firstname: true,
                    patient_lastname: true,
                },
                stage: {
                    stage_id: true,
                    stage_name: true,
                    description: true,
                },
                history_treatment: {
                    history_id: true,
                }
            },
            where: [
                { status_show_display: true },
            ],
            order: {
                bed_number: "ASC"
            },
        });

        return queues.map(queue => ({
            ...queue,
            hasHistory: !!queue.history_treatment
        }));
    }

    async detele_queue(queue_id: number) {
        const result = await this.QueueRepository.delete(queue_id);
        if (result.affected && result.affected > 0) {
            return {
                code: HttpStatus.OK,
                status: 'success',
                message: 'ลบคิวสำเร็จ !!',
            }
        } else {
            return {
                code: HttpStatus.NOT_FOUND,
                status: 'error',
                message: 'ไม่พบคิวที่ต้องการลบ',
            };
        }
    }

    async findqueueOne(queue_id: number) {
        return this.QueueRepository.findOne({
            where: { queue_id },
            relations: ['patient', 'stage'],
            select: {
                queue_id: true,
                bed_number: true,
                status: true,
                patient: {
                    patient_HN: true,
                    patient_id: true,
                    patient_title: true,
                    patient_firstname: true,
                    patient_lastname: true,
                },
                stage: {
                    stage_id: true,
                    stage_name: true,
                    description: true,
                },
            },
        });

    }

    async updateStatus(queue_id: number, status: 'waiting' | 'in_progress' | 'done') {
        const queue = await this.QueueRepository.findOne({ where: { queue_id } });
        if (!queue) throw new NotFoundException('Queue not found');
        queue.status = status;
        return this.QueueRepository.save(queue);
    }

    async updateQueueStage(queue_id: number, newStageId: number) {
        const queue = await this.QueueRepository.findOne({ where: { queue_id } });
        if (!queue) throw new Error('Queue not found');

        const stage = await this.TreatmentStageRepository.findOne({ where: { stage_id: newStageId } });
        if (!stage) throw new Error('Stage not found');
        queue.stage = stage;
        await this.QueueRepository.save(queue);
    }

    async updateQueueDisplayStatus(queue_id: number, status_show_display: boolean) {
        try {
            const Queuefound = await this.QueueRepository.findOneBy({ queue_id });

            if (!Queuefound) {
                return {
                    success: false,
                    message: 'ไม่พบข้อมูลคิว',
                };
            }

            Queuefound.status_show_display = status_show_display;

            await this.QueueRepository.save(Queuefound);

            return {
                success: true,
                message: 'อัปเดตสถานะการแสดงผลคิวสำเร็จ !!',
            };
        } catch (error) {
            console.error(error);
            return {
                success: false,
                message: 'เกิดข้อผิดพลาดในการอัปเดตสถานะ',
            };
        }
    }

    
}
