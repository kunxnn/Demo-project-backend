import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Patient } from '../patient/entities/patient.entity';
import { historytreatment } from '../historytreatment/entities/historytreatment.entity';
import { proceduredetail } from '../procedure-detail/entities/procedure-detail.entity';
import { vascularside } from '../vascular-side/entities/vascular-side.entity';
import { Repository } from 'typeorm';
import { DataSource } from 'typeorm';
import * as ExcelJS from 'exceljs';

@Injectable()
export class ReportsService {
    constructor(
        @InjectRepository(Patient)
        private PatientRepo: Repository<Patient>,

        @InjectRepository(historytreatment)
        private historytreatmentRepo: Repository<historytreatment>,

        @InjectRepository(proceduredetail)
        private proceduredetailRepo: Repository<proceduredetail>,

        @InjectRepository(vascularside)
        private vascularsideRepo: Repository<vascularside>,

        private dataSource: DataSource

    ) { }

    async getReport(month?: string, year?: string) {
        const queryDateCondition = () => {
            if (month && month !== 'all' && year && year !== 'เลือกปี') {
                return `DATE_FORMAT(history.registerdate, '%m') = :month AND DATE_FORMAT(history.registerdate, '%Y') = :year`; //เลือกปีและทุกเดือน
            } else if (year && year !== 'เลือกปี') {
                return `DATE_FORMAT(history.registerdate, '%Y') = :year`; //เลือกปีและเลือกรายเดือนไม่ใช่ ทุกเดือน
            } else {
                return '1=1'; //ถ้าไม่เลือกสักอย่าง หรือเลือก  เดือนall และเลือกปี
            }
        };

        const params: any = {};

        if (month && month !== 'all') params.month = month;
        if (year && year !== 'เลือกปี') params.year = year;

        const genderCounts_obj = await this.PatientRepo
            .createQueryBuilder('patient')
            .leftJoin('patient.histories', 'history')
            .select(`COUNT(DISTINCT CASE WHEN patient.patient_gender = 'ชาย' THEN patient.patient_id END)`, 'maleCount')
            .addSelect(`COUNT(DISTINCT CASE WHEN patient.patient_gender = 'หญิง' THEN patient.patient_id END)`, 'femaleCount')
            .where(queryDateCondition(), params)
            .getRawOne();

        const maleCount = genderCounts_obj.maleCount;
        const femaleCount = genderCounts_obj.femaleCount;

        // const count_type_historytreatment_IPD_OPD_Obj = await this.PatientRepo
        //     .createQueryBuilder('patient')
        //     .leftJoin('patient.histories', 'history')
        //     .select(COUNT(DISTINCT CASE WHEN history.typehistorytreatment = 'OPD' THEN patient.patient_id END), 'patient_count_OPD')
        //     .addSelect(COUNT(DISTINCT CASE WHEN history.typehistorytreatment = 'IPD' THEN patient.patient_id END), 'patient_count_IPD')
        //     .getRawOne();

        const count_type_historytreatment_IPD_OPD_Obj = await this.PatientRepo
            .createQueryBuilder('patient')
            .leftJoin('patient.histories', 'history')
            .select(`COUNT(CASE WHEN history.typehistorytreatment = 'OPD' THEN 1 END)`, 'patient_count_OPD')
            .addSelect(`COUNT(CASE WHEN history.typehistorytreatment = 'IPD' THEN 1 END)`, 'patient_count_IPD')
            .where(queryDateCondition(), params)
            .getRawOne();

        const IPDCount = count_type_historytreatment_IPD_OPD_Obj.patient_count_IPD;
        const OPDCount = count_type_historytreatment_IPD_OPD_Obj.patient_count_OPD;

        const ward_id = {
            OPDMedcare: '22',
            IPDclinic: '27',
            hospital_sungmen: '20',
            hospital_denchai: '21',
            hospital_RongKwang: '24',
            hospital_phrae: '23',
            hospital_christan: '25',
            hospital_phraeram: '26'
        };

        interface WardCounts {
            OPDMedcare: number;
            IPDclinic: number;
            hospital_sungmen: number;
            hospital_denchai: number;
            hospital_RongKwang: number;
            hospital_phrae: number;
            hospital_christan: number;
            hospital_phraeram: number;
        }

        const counts_ward: WardCounts = {} as WardCounts;

        for (const [key, ward] of Object.entries(ward_id)) {
            const qb = this.historytreatmentRepo.createQueryBuilder('h');
            qb.where('h.Ward = :ward', { ward });
            if (params.month && params.year) {
                qb.andWhere("DATE_FORMAT(h.registerdate, '%m') = :month", { month: params.month });
                qb.andWhere("DATE_FORMAT(h.registerdate, '%Y') = :year", { year: params.year });
            } else if (params.year) {
                qb.andWhere("DATE_FORMAT(h.registerdate, '%Y') = :year", { year: params.year });
            }
            counts_ward[key as keyof WardCounts] = await qb.getCount();
        }

        const counts_procedure = await this.proceduredetailRepo
            .createQueryBuilder('pd')
            .leftJoin('pd.history', 'history')
            .select(`COUNT(CASE WHEN pd.procedure_id = 7 THEN 1 END)`, 'perm_cath_count')
            .addSelect(`COUNT(CASE WHEN pd.procedure_id = 10 THEN 1 END)`, 'off_perm_cath_count')
            .addSelect(`COUNT(CASE WHEN pd.procedure_id = 11 THEN 1 END)`, 'Off_DLC_count')
            .where(queryDateCondition(), params)
            .getRawOne();

        const count_procedure_permcath = counts_procedure.perm_cath_count;
        const count_procedure_offpermcath = counts_procedure.off_perm_cath_count;
        const count_procedure_offdlc = counts_procedure.Off_DLC_count;

        const vascularDLC = await this.vascularsideRepo
            .createQueryBuilder('v')
            .leftJoin('v.history', 'history')
            .where('v.sides_id = :sideId', { sideId: 4 })
            .andWhere(queryDateCondition(), params)
            .getCount();

        return {
            male: maleCount,
            female: femaleCount,
            IPD: IPDCount,
            OPD: OPDCount,
            OPDMedcare: counts_ward.OPDMedcare,
            IPDclinic: counts_ward.IPDclinic,
            hospital_sungmen: counts_ward.hospital_sungmen,
            hospital_denchai: counts_ward.hospital_denchai,
            hospital_RongKwang: counts_ward.hospital_RongKwang,
            hospital_phrae: counts_ward.hospital_phrae,
            hospital_christan: counts_ward.hospital_christan,
            hospital_phraeram: counts_ward.hospital_phraeram,
            procedure_permcath: count_procedure_permcath,
            procedure_offpermcath: count_procedure_offpermcath,
            procedure_offdlc: count_procedure_offdlc,
            vascularDLC: vascularDLC
        };
    }


    async generateExcelReport(month: string, year: string) {
        const query = this.dataSource.createQueryRunner();

        const data = await this.dataSource.query(
            `
                SELECT 
                    tb_patient.*,(select name_th from th_province where province_id = tb_patient.province_id) province_name, 
                    (select name_th from th_district where district_id = tb_patient.district_id) district_name, 
                    (select name_th from th_subdistrict where subdistrict_id = tb_patient.subdistrict_id) subdistrict_name, 
                    (select zipcode from th_subdistrict where subdistrict_id =tb_patient.subdistrict_id) zipcode,
                    tb_historytreatment.*,
                    tb_detail_procedure.*,
                    tb_sis.name_sis,
                    tb_ward.ward_name,
                    tb_procedure.name_procedure,
                    tb_respiration.name_respiration,
                    tb_vascular_sides.side_name,
                    tb_vascular.name_vascular,
                    tb_vascular_subsideoptions.suboption_name
                FROM 
                    tb_patient
                LEFT JOIN
               		tb_sis ON tb_patient.patient_sis = tb_sis.sis_id
                LEFT JOIN 
                    tb_historytreatment ON tb_patient.patient_id = tb_historytreatment.patient_id_history
                LEFT JOIN 
                	tb_ward ON tb_historytreatment.Ward = tb_ward.ward_id
                LEFT JOIN
                	tb_respiration ON tb_historytreatment.respiration = tb_respiration.id
                LEFT JOIN 
                    tb_detail_procedure ON tb_historytreatment.history_id = tb_detail_procedure.history_id_detailpro
                LEFT JOIN 
                    tb_procedure ON tb_detail_procedure.procedure_id = tb_procedure.id
                LEFT JOIN
                    tb_vascular_sides ON tb_historytreatment.history_id = tb_vascular_sides.history_id_vasside
                LEFT JOIN
                    tb_vascular ON tb_vascular_sides.vascular_id_sides = tb_vascular.vascular_id
                LEFT JOIN
                    tb_vascular_subsideoptions ON tb_vascular_sides.sides_id = tb_vascular_subsideoptions.sides_id
                WHERE 
                    DATE_FORMAT(tb_historytreatment.registerdate, '%m') = ?
                    AND DATE_FORMAT(tb_historytreatment.registerdate, '%Y') = ?
                    AND tb_historytreatment.Ward IN (
                '22', '27', '20', 
                '21', '24', '23', 
                '25', '26'
                )
                ORDER BY tb_historytreatment.registerdate ASC
                `,
            [month, year]
        );

        // สร้าง Workbook และ Worksheet
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Report');

        // สร้าง Header
        worksheet.columns = [
            { header: 'HN', key: 'patient_HN', width: 15 },
            { header: 'ชื่อ', key: 'fullname', width: 10 },
            { header: 'อายุ', key: 'patient_age', width: 20 },
            { header: 'ที่อยู่', key: 'address', width: 20 },
            { header: 'สิทธิ์', key: 'name_sis', width: 30 },
            { header: 'ประเภทผู้ป่วย', key: 'patient_type', width: 30 },
            { header: 'เพศ', key: 'patient_gender', width: 30 },
            { header: 'สุขภาพ', key: 'patient_health', width: 30 },
            { header: 'AN', key: 'AN', width: 15 },
            { header: 'Ward', key: 'ward_name', width: 20 },
            { header: 'Bed', key: 'Bed', width: 20 },
            { header: 'doctor', key: 'doctor', width: 20 },
            { header: 'ChronicDisease', key: 'ChronicDisease', width: 30 },
            { header: 'diangnosis', key: 'diangnosis', width: 20 },
            { header: 'respiration', key: 'name_respiration', width: 20 },
            { header: 'วันที่ลงทะเบียน', key: 'registerdate', width: 20 },
            { header: 'ประเภท', key: 'typehistorytreatment', width: 20 },
            { header: 'หัตการ', key: 'name_procedure', width: 15 },
            { header: 'Bleed', key: 'bleed', width: 15 },
            { header: 'LF', key: 'LeftRight', width: 15 },
            { header: 'vein', key: 'internalijulavein', width: 15 },
            { header: 'DBLPerm', key: 'DBLPerm', width: 15 },
            { header: 'vascular', key: 'name_vascular', width: 15 },
            { header: 'side', key: 'side_name', width: 15 },
            { header: 'IJ&F', key: 'suboption_name', width: 15 },
        ];

        // console.log(data[0]);

        data.forEach((row) => {
            const fullname = `${row.patient_title || ''} ${row.patient_firstname || ''} ${row.patient_lastname || ''}`.trim();

            const address = `${row.patient_address || ''} ${row.subdistrict_name || ''} ${row.district_name || '' } ${row.province_name || '' } ${row.zipcode || '' }`.trim(); // สมมุติคุณมีฟิลด์ที่อยู่

            worksheet.addRow({
                ...row,
                fullname,
                address
            });
        });

        return workbook;
    }



}