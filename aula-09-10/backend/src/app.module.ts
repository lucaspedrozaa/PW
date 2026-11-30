import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { dataSourceOptions } from './data-source';
import { ProjetosModule } from './projetos/projetos.module';
import { TarefasModule } from './tarefas/tarefas.module';

@Module({
  imports: [TypeOrmModule.forRoot(dataSourceOptions), ProjetosModule, TarefasModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
