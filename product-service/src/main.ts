import { NestFactory } from '@nestjs/core';
import { AppModule, ObserveInstrument } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    instrument: ObserveInstrument,
  });

  const port = process.env.PORT ?? 3002;
  await app.listen(port);
  console.log(`Product Service running on http://localhost:${3002}`);
}
void bootstrap();