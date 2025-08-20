import { Entity, PrimaryGeneratedColumn, Column , OneToMany ,  ManyToOne, JoinColumn } from 'typeorm'
import { Province } from './province.entity';
import { Subdistrict } from './subdistrict.entity';

@Entity('th_district')
export class District {
  @PrimaryGeneratedColumn()
  district_id: number;

  @Column()
  name_th: string;

  @Column()
  name_en: string;
  

  
  @ManyToOne(() => Province, province => province.districts)
  @JoinColumn({ name: 'province_id' })
  province: Province;

  @OneToMany(() => Subdistrict, subdistrict => subdistrict.district)
  subdistricts: Subdistrict[];
}
