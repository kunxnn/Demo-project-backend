import { Controller, Get, Param} from '@nestjs/common';
import { LocationService } from './location.service';


@Controller('locations')
export class LocationController {
  constructor(private readonly locationService: LocationService) {}

  @Get('provinces')
  getProvinces() {
    return this.locationService.getProvinces();
  }

  @Get('districts/:provinceId')
  getDistricts(@Param('provinceId') provinceId: number) {
    return this.locationService.getDistrictsByProvince(provinceId);
  }

  @Get('subdistricts/:districtId')
  getSubdistricts(@Param('districtId') districtId: number) {
    return this.locationService.getSubdistrictsByDistrict(districtId);
  }

  @Get('zipcode/:subdistrictId')
  getZipcode(@Param('subdistrictId') subdistrictId: number) {
    return this.locationService.getZipcodeBySubdistrict(subdistrictId);
  }
}
