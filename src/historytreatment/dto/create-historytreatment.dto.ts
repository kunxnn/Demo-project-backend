export class CreatehistorytreatmentDto {
     history_id: number;
     patient_id_history: number;
     queue_id?: number; 
     AN: string;
     Ward: string;
     Bed: string;
     doctor: string;
     ChronicDisease: string;
     diangnosis: string;
     respiration: string;
     registerdate: string;
     typehistorytreatment: string;
     procedure_id: number; 
     bleed?: string;
     LeftRight?: string;
     internalijulavein?: string;
     DBLPerm?: string;
     vascular_id_sides: number;
     side_name?: string;
     suboption_name?: string;

// ? คือมีค่าหรือไม่มีค่าก็ได้ แค่ต้องตรงกับ type ที่กำหนดไว้
}
