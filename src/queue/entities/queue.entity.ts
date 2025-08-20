import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne, JoinColumn, OneToOne } from 'typeorm';
import { Patient } from '../../patient/entities/patient.entity';
import { TreatmentStageEntity } from '../../queue/entities/treatment_stage.entity';
import { historytreatment } from '../../historytreatment/entities/historytreatment.entity';

@Entity('queue')
export class QueueEntity {
    @PrimaryGeneratedColumn()
    queue_id: number;

    @Column({ nullable: true })
    bed_number: number;

    @Column()
    patient_id: number;

    @ManyToOne(() => Patient, (patient) => patient.queue, { nullable: false, onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'patient_id' })
    patient: Patient;

    @ManyToOne(() => TreatmentStageEntity, (stage) => stage.queues, { nullable: true, onDelete: 'RESTRICT' })
    @JoinColumn({ name: 'stage_id' })
    stage: TreatmentStageEntity;

    @OneToOne(() => historytreatment, history => history.queue)
    history_treatment: historytreatment;

    @Column({
        type: 'enum',
        enum: ['waiting', 'in_progress', 'done'],
    })
    status: 'waiting' | 'in_progress' | 'done';

    @Column({ type: 'datetime', nullable: true })
    start_time: Date;

    @Column({ type: 'datetime', nullable: true })
    end_time: Date;

    @CreateDateColumn({ type: 'timestamp' })
    created_at: Date;

    @UpdateDateColumn({ type: 'timestamp' })
    updated_at: Date;

    @Column({ type: 'boolean', default: false })
    status_show_display: boolean;
}
