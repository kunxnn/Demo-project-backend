import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Province } from './entities/province.entity';
import { District } from './entities/district.entity';
import { Subdistrict } from './entities/subdistrict.entity';


@Injectable()
export class LocationService {
  constructor(
    @InjectRepository(Province) private provinceRepo: Repository<Province>,
    @InjectRepository(District) private districtRepo: Repository<District>,
    @InjectRepository(Subdistrict) private subdistrictRepo: Repository<Subdistrict>,
  ) { }

  async getProvinces() {
    return this.provinceRepo.find({
      order: { name_th: 'ASC' }
    });
  }

  async getDistrictsByProvince(provinceId: number) {
    return this.districtRepo.find({ where: { province: { province_id: provinceId } } });
  }

  async getSubdistrictsByDistrict(districtId: number) {
    return this.subdistrictRepo.find({ where: { district: { district_id: districtId } } });
  }

  async getZipcodeBySubdistrict(subdistrictId: number) {
    const subdistrict = await this.subdistrictRepo.findOne({ where: { subdistrict_id: subdistrictId } });
    return subdistrict?.zipcode;
  }
}