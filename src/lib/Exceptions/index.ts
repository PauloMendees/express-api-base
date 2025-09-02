import { ZodError } from 'zod';
import { Response } from 'express';
import { AxiosError } from 'axios';
import { PrismaClientKnownRequestError } from '@prisma/client/runtime/library';
const logger = require('pino')();

export class Exception {
  constructor(private error: unknown) {}

  response(res: Response) {
    if (this.error instanceof PrismaClientKnownRequestError) {
      if (this.error.code === 'P2025') {
        return res.status(404).json({
          message: 'Entidade não existe.',
        });
      }
      return res.status(422).json({
        message: 'Entidade já existe.',
      });
    }

    if (this.error instanceof AxiosError) {
      return res.status(422).json(this.error.response?.data);
    }

    if (this.error instanceof ZodError) {
      const log = logger.child({ error: this.error });
      log.info('ZodError - fields validation');
      return res.status(406).json({
        message: 'Error on fields validation.',
        fields: this.error.issues.map((issue) => issue.path[0]),
      });
    }
    if (this.error instanceof Error) {
      const log = logger.child({ error: this.error });
      log.info('Node error');
      return res.status(400).json({
        message: this.error.message,
      });
    }
    const log = logger.child({ error: this.error });
    log.info('Node error');
    return res.status(500).json({
      message: 'Internal server error.',
    });
  }
}