import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tb_sis')
export class Sis {
  @PrimaryGeneratedColumn()
  sis_id: number;

  @Column()
  name_sis: string;
}
