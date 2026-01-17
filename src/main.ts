import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConsoleLogger, ValidationPipe } from '@nestjs/common';

// entry file 
async function bootstrap() {
  // override default logger
  const app = await NestFactory.create(AppModule, {
    // logger : ['error', 'warn', 'log', 'debug', 'verbose', 'fatal'],
    logger : new ConsoleLogger({
      json :true,
      colors : true
    }),
  });
  app.useGlobalPipes(new ValidationPipe());
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
