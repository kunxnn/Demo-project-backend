import { Entity, PrimaryGeneratedColumn, Column } from 'typeorm';

@Entity('tb_ward')
export class Ward {
  @PrimaryGeneratedColumn()
  ward_id: number;

  @Column()
  ward_name: string;
}
