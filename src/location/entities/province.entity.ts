import { Entity, PrimaryGeneratedColumn, Column, OneToMany } from 'typeorm'
import { District } from './district.entity';

@Entity('th_province')
export class Province {
  @PrimaryGeneratedColumn()
  province_id: number;

  @OneToMany(() => District, district => district.province)
  districts: District[];

  @Column()
  name_th: string;

  @Column()
  name_en: string;


}