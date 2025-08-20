import { Entity, PrimaryGeneratedColumn, Column ,OneToMany} from 'typeorm';
import { QueueEntity } from '../../queue/entities/queue.entity';

@Entity('treatment_stages')
export class TreatmentStageEntity {
  @PrimaryGeneratedColumn()
  stage_id: number;

  @Column()
  stage_name: string;

  @Column({ type: 'text', nullable: true })
  description

  @OneToMany(() => QueueEntity, (queue) => queue.stage)
  queues: QueueEntity[];
}
