import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Todas as rotas passam a começar com /api (ex.: /api/projetos).
  app.setGlobalPrefix('api');

  // Validação global dos DTOs.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true, // remove campos que não estão no DTO
      forbidNonWhitelisted: true, // e responde 400 se vier campo a mais
      transform: true, // converte o body para a classe do DTO
    }),
  );

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();