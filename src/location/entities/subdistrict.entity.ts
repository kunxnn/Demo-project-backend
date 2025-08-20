import { Entity, PrimaryGeneratedColumn, Column , OneToMany ,  ManyToOne, JoinColumn } from 'typeorm'
import { District } from './district.entity';

@Entity('th_subdistrict')
export class Subdistrict {
  @PrimaryGeneratedColumn()
  subdistrict_id: number;

  @Column()
  name_th: string;

  @Column()
  name_en: string;

  @Column()
  lat: string;
  
  @Column()
  long: string;

  @Column()
  zipcode: string;

  @ManyToOne(() => District, district => district.subdistricts)
  @JoinColumn({ name: 'district_id' })
  district: District;
}
