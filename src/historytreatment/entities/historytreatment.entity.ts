import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn ,OneToOne} from 'typeorm';
import { Patient } from '../../patient/entities/patient.entity'
import { QueueEntity } from '../../queue/entities/queue.entity';
@Entity('tb_historytreatment')
export class historytreatment {
  @PrimaryGeneratedColumn()
  history_id: number;

  @Column()
  patient_id_history: number;

  @ManyToOne(() => Patient, patient => patient.histories)
  @JoinColumn({ name: 'patient_id_history' })
  patient: Patient;

  @Column({ nullable: true })
  queue_id: number;

  @OneToOne(() => QueueEntity, queue => queue.history_treatment)
  @JoinColumn( {name: 'queue_id'})
  queue: QueueEntity;

  @Column({ nullable: true })
  AN: string;

  @Column()
  Ward: string;

  @Column({ nullable: true })
  Bed: string;

  @Column()
  doctor: string;

  @Column({ nullable: true })
  ChronicDisease: string;

  @Column({ nullable: true })
  diangnosis: string;

  @Column()
  respiration: string;

  @Column({ nullable: true })
  registerdate: string;

  @Column()
  typehistorytreatment: string;

}
