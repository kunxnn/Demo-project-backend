import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { historytreatment } from '../../historytreatment/entities/historytreatment.entity';

@Entity('tb_vascular_sides')
export class vascularside {
  @PrimaryGeneratedColumn({ name: 'sides_id' })
  sides_id: number;

  @ManyToOne(() => historytreatment)
  @JoinColumn({ name: 'history_id_vasside' }) 
  history: historytreatment;

  @Column()
  history_id_vasside: number;

  @Column()
  patient_id_vasside: number;

  @Column()
  vascular_id_sides: number;

  @Column({ nullable: true })
  side_name: string;
}
