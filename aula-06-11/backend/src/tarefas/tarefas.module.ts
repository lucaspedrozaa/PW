import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MailModule } from '../mail/mail.module';
import { StorageModule } from '../storage/storage.module';
import { Tarefa } from './entities/tarefa.entity';
import { TarefasController } from './tarefas.controller';
import { TarefasService } from './tarefas.service';

@Module({
  imports: [TypeOrmModule.forFeature([Tarefa]), StorageModule, MailModule],
  controllers: [TarefasController],
  providers: [TarefasService],
})
export class TarefasModule {}
