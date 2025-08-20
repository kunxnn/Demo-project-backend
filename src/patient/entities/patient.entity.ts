import { Entity, PrimaryGeneratedColumn, Column , OneToMany} from 'typeorm'
import { historytreatment } from '../../historytreatment/entities/historytreatment.entity';
import { QueueEntity } from '../../queue/entities/queue.entity';

@Entity('tb_patient') 
export class Patient {
  @PrimaryGeneratedColumn()
  patient_id: number

  @Column()
  nurse_id_tbpatient: number

  @OneToMany(() => historytreatment, history => history.patient)
  histories: historytreatment[];

  @Column()
  patient_HN: string

  @Column()
  patient_title: string

  @Column()
  patient_firstname: string

  @Column()
  patient_lastname: string

  @Column()
  patient_age: string

  @Column({ nullable: true })
  patient_address: string

  @Column()
  province_id: number

  @Column()
  district_id: number

  @Column()
  subdistrict_id: number

  @Column()
  patient_zipcode: string

  @Column()
  patient_sis: string

  @Column()
  patient_type: string

  @Column()
  patient_gender: string

  @Column({ nullable: true })
  patient_health: string

  @OneToMany(() => QueueEntity, (queue) => queue.patient)
  queue: QueueEntity[];
}
