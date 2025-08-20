import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tb_vascular')
export class vascular {
  @PrimaryGeneratedColumn()
  vascular_id: number;

  @Column()
  name_vascular: string;

  @Column()
  status_LR: number;

  @Column()
  status_doublelumen: number;
}
