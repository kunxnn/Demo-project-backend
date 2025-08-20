import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tb_respiration')
export class respiration {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name_respiration: string;
}
