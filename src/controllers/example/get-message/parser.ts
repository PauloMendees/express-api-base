import { Request } from 'express';
import { z } from 'zod';

const parserObject = z.object({
  message: z.string()
});

export const GetMessageParser = (req: Request) => {
  return parserObject.parse(req.query);
};

export type GetMessageQuery = z.infer<typeof parserObject>;