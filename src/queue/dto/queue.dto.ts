export class Createqueue {
    patient_id: number;
    stage_id: number;
    bed_number: number;
    status: 'waiting' | 'in_progress' | 'done';
}