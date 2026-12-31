import { Injectable } from '@nestjs/common';

@Injectable()
export class LoggerService {
  log(context: string, message: string): void {
    console.log(
      `[LoggerService] [${new Date().toISOString()}] [${context}] ${message}`,
    );
  }

  warn(context: string, message: string): void {
    console.warn(
      `[LoggerService] [${new Date().toISOString()}] [WARN] [${context}] ${message}`,
    );
  }

  error(context: string, message: string): void {
    console.error(
      `[LoggerService] [${new Date().toISOString()}] [ERROR] [${context}] ${message}`,
    );
  }
}
