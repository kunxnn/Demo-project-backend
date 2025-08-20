import { Controller, Get, Post, Body, Param, Put, Delete, Patch, Query } from '@nestjs/common';
import { QueueService } from './queue.service';
import { Createtreatmentstage } from './dto/treatment_stage.dto';
import { Createqueue } from './dto/queue.dto';
import { UpdatehistorytreatmentDto } from './dto/update-queue';
@Controller('queue')
export class QueueController {
    constructor(private readonly queueService: QueueService) { }

    @Get('treatmentstage')
    findAll() {
        return this.queueService.findAll();
    }

    @Get('treatmentstage/:stage_id')
    findOne(@Param('stage_id') stage_id: number) {
        return this.queueService.findstagebyOne(stage_id);
    }

    @Post('treatmentstage/create')
    create(@Body() dto: Createtreatmentstage) {
        return this.queueService.create(dto);
    }

    @Put('treatmentstage/update/:stage_id')
    update(@Param('stage_id') stage_id: string, @Body() Createtreatmentstage: Partial<Createtreatmentstage>) {
        return this.queueService.updatetreatmentstage(+stage_id, Createtreatmentstage);
    }

    @Delete('treatmentstage/detele/:stage_id')
    delete(@Param('stage_id') stage_id: number) {
        return this.queueService.detele(+stage_id);
    }

    @Post('create')
    createqueue(@Body() dto: Createqueue) {
        return this.queueService.create_queue(dto);
    }

    @Put('update/:queue_id')
    updatequeue(
        @Param('queue_id') queue_id: number,
        @Body() data: Partial<UpdatehistorytreatmentDto>,
    ) {
        return this.queueService.updatequeue(queue_id, data);
    }

    @Get()
    findAllqueue() {
        return this.queueService.findAllqueue();
    }

    @Get('findallhistoryqueue')
    findAllhistoryqueue() {
        return this.queueService.findAllhistoryqueue();
    }

    @Get('showQueue')
    showQueue() {
        return this.queueService.showQueue();
    }

    @Get('viewtreatment/:history_id')
    viewtreatment(@Param('history_id') history_id: number) {
        return this.queueService.findByHistoryId(history_id);
    }

    @Delete('detele/:queue_id')
    deletequeue(@Param('queue_id') queue_id: number) {
        return this.queueService.detele_queue(+queue_id);
    }

    @Get('findone/:queue_id')
    findOnequeue(@Param('queue_id') queue_id: number) {
        return this.queueService.findqueueOne(queue_id);
    }

    @Patch(':queue_id/status')
    async updateStatus(
        @Param('queue_id') queue_id: number,
        @Body('status') status: 'waiting' | 'in_progress' | 'done',
    ) {
        return this.queueService.updateStatus(queue_id, status);
    }

    @Patch(':queue_id/stage')
    async updateStage(
        @Param('queue_id') queue_id: number,
        @Body('stage') stage: number,
    ) {
        return this.queueService.updateQueueStage(queue_id, stage);
    }

    @Put('toggle-display/:queue_id')
    async toggleDisplay(@Param('queue_id') queue_id: number, @Body('status_show_display') status: boolean) {
        return this.queueService.updateQueueDisplayStatus(queue_id, status);
    }
}



