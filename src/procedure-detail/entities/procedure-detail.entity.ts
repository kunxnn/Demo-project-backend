import { Entity, PrimaryGeneratedColumn, Column ,ManyToOne ,JoinColumn} from 'typeorm';
import { historytreatment } from '../../historytreatment/entities/historytreatment.entity';
@Entity('tb_detail_procedure')
export class proceduredetail {
  @PrimaryGeneratedColumn({ name: 'detailprocedure_id' }) 
  detailprocedure_id: number;

  @Column()
  history_id_detailpro: number;

  @ManyToOne(() => historytreatment)
  @JoinColumn({ name: 'history_id_detailpro' })
  history: historytreatment;

  @Column()
  patient_id_detailpro: number;

  @Column({ nullable: true })
  procedure_id: number;

  @Column({ nullable: true })
  bleed: string;

  @Column({ nullable: true })
  LeftRight: string;

  @Column({ nullable: true })
  internalijulavein: string;

  @Column({ nullable: true })
  DBLPerm: string;
}

