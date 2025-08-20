import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { historytreatment } from '../../historytreatment/entities/historytreatment.entity';

@Entity('tb_vascular_subsideoptions')
export class vascularsubsideoptions {
  @PrimaryGeneratedColumn({ name: 'subsideoptions_id' })
  subsideoptions_id: number;

  @ManyToOne(() => historytreatment)
  @JoinColumn({ name: 'history_id_subsideoptions' })
  history: historytreatment;

  @Column()
  history_id_subsideoptions: number;

  @Column()
  patient_id_subsideoptions: number;

  @Column()
  sides_id: number;

  @Column({ nullable: true })
  suboption_name: string;
}
