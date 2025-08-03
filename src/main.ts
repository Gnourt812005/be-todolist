import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  const startTime = Date.now();
  const logger = new Logger('Bootstrap');
  logger.log('🚀 Starting application...');
  
  const app = await NestFactory.create(AppModule); 
  const config = new DocumentBuilder()
    .setTitle('Swagger example')
    .setDescription('The API Docs')
    .setVersion('1.0')
    .addBearerAuth()
    // .addTag('cats')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(process.env.PORT ?? 3000);
  const startupTime = Date.now() - startTime; 
  logger.log(`⏱️  Total startup time: ${startupTime}ms`);
}
bootstrap();
