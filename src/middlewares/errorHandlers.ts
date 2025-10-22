import { Request, Response, NextFunction } from 'express';

export function notFound(req: Request, res: Response) {
  res.status(404).json({ message: 'Not Found' });
}

export function errorHandler(err: any, req: Request, res: Response, next: NextFunction) {
  if (Array.isArray(err) && err[0] && err[0].constraints) {
    // class-validator errors
    const messages = err.flatMap((e: any) => Object.values(e.constraints));
    return res.status(400).json({ errors: messages });
  }
  if (err.response && err.response.status) {
    // error from axios / external API
    const status = err.response.status;
    const message = err.response.data?.message || err.message;
    return res.status(status).json({ message });
  }
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
}
