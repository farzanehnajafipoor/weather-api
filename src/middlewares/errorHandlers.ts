import { Request, Response, NextFunction } from 'express';
import { ValidationError } from 'class-validator';

export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: 'Not Found' });
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  // Handle class-validator errors
  if (Array.isArray(err) && err[0] && (err[0] as ValidationError).constraints) {
    const messages: string[] = [];
    for (const e of err as ValidationError[]) {
      if (e.constraints) {
        messages.push(...Object.values(e.constraints));
      }
    }
    return res.status(400).json({ errors: messages });
  }

  // Handle Axios / external API errors
  if (err.response && err.response.status) {
    const status = err.response.status;
    const message = err.response.data?.message || err.message;
    return res.status(status).json({ message });
  }

  // Fallback for unexpected errors
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
}
