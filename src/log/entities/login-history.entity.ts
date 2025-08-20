import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('login_history')
export class LoginHistory {
  @PrimaryGeneratedColumn()
  log_id: number;

  @Column()
  nurse_id: number;

  @Column({ nullable: true })
  device: string; 

  @Column({ nullable: true })
  browser: string;

  @Column() 
  status: string;

  @Column() 
  action: string;

  @CreateDateColumn()
  date_log: Date;
}