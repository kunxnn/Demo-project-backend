import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tb_procedure')
export class procedure {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name_procedure: string;

  @Column()
  status_bleed: number;

  @Column()
  status_LR: number;

  @Column()
  status_internalijulavein: number;

  @Column()
  status_doublelumen: number;
}
