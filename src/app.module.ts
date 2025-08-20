import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { ConfigModule } from '@nestjs/config';

//Nurse
import { Nurse } from './nurse/entities/nurse.entity';
import { NurseModule } from './nurse/nurse.module';

//patient
import { PatientModule } from './patient/patient.module';
import { Patient } from './patient/entities/patient.entity';

//historytreatment
import { historytreatmentModule } from './historytreatment/historytreatment.module';
import { historytreatment } from './historytreatment/entities/historytreatment.entity';


//locaition
import { LocationModule } from './location/location.module';
import { Province } from './location/entities/province.entity';
import { District } from './location/entities/district.entity';
import { Subdistrict } from './location/entities/subdistrict.entity';

//Ward
import { WardModule } from './ward/ward.module';
import { Ward } from './ward/entities/ward.entity';

//sis
import { SisModule } from './sis/sis.module';
import { Sis } from './sis/entities/sis.entity';

//respiration
import { respirationModule } from './respiration/respiration.module';
import { respiration } from './respiration/entities/respiration.entity';

//respiration
import { procedureModule } from './procedure/procedure.module';
import { procedure } from './procedure/entities/procedure.entity';

//vascular
import { vascularModule } from './vascular/vascular.module';
import { vascular } from './vascular/entities/vascular.entity';

//vascularside
import { vascularsideModule } from './vascular-side/vascular-side.module';
import { vascularside } from './vascular-side/entities/vascular-side.entity';

//vascularsubsideoptions
import { vascularsubsideoptionsModule } from './vascular-subsideoptions/vascular-subsideoptions.module';
import { vascularsubsideoptions } from './vascular-subsideoptions/entities/vascular-subsideoptions.entity';


//procedure-detail
import { proceduredetail } from './procedure-detail/entities/procedure-detail.entity';
import { proceduredetailModule } from './procedure-detail/procedure-detail.module';

//report
import { ReportsModule } from './report/reports.module';

//log
import { LoginHistory } from './log/entities/login-history.entity';
import { LoginHistoryModule } from './log/log.module';

//queue
import { QueueModule } from '././queue/queue.module';
import { QueueEntity } from './queue/entities/queue.entity';
import { TreatmentStageEntity } from './queue/entities/treatment_stage.entity';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: '0.tcp.ap.ngrok.io', //localhost
      port: 11541, //3306
      username: 'root',
      password: 'root2548',
      database: 'medicalrecords',
      entities: [
        Nurse,Patient,Sis,Province,
        District,Subdistrict,Ward,
        respiration,procedure,vascular,
        historytreatment,proceduredetail,
        vascularside,vascularsubsideoptions,
        LoginHistory,QueueEntity,TreatmentStageEntity],
      synchronize: true,
      dropSchema: false
    }),
    AuthModule,
    NurseModule,
    PatientModule,
    SisModule,
    LocationModule,
    WardModule,
    respirationModule,
    procedureModule,
    vascularModule,
    historytreatmentModule,
    proceduredetailModule,
    vascularsideModule,
    vascularsubsideoptionsModule,
    ReportsModule,
    LoginHistoryModule,
    QueueModule
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
