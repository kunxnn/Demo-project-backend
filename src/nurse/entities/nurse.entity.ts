import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('tb_nurse')
export class Nurse {
  @PrimaryGeneratedColumn()
  nurse_id: number;

  @Column()
  nurse_code: number;

  @Column()
  nurse_title: string;

  @Column()
  nurse_fname: string;

  @Column()
  nurse_lname: string;

  @Column()
  nurse_username: string;

  @Column()
  nurse_password: string;

  @Column()
  type: string;
}
