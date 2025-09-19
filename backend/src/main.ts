import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({ whitelist: true }));

  const frontend = process.env.FRONTEND_URL ?? 'http://localhost:3000';
  app.enableCors({ origin: frontend, credentials: true });

  const port = process.env.PORT ?? 3001;
  await app.listen(Number(port));
  console.log(`Backend on http://localhost:${port}`);
}
bootstrap();