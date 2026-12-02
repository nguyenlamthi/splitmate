import type { NextFunction, Request, Response } from 'express';
import { env } from '../lib/env.js';

interface HttpSyntaxError extends SyntaxError {
  status?: number;
  body?: unknown;
}

export function notFoundHandler(_req: Request, res: Response): void {
  res.status(404).json({ error: 'Không tìm thấy đường dẫn API' });
}

export function errorHandler(
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void {
  void _next;

  if (
    err instanceof SyntaxError &&
    ('body' in err || (err as HttpSyntaxError).status === 400)
  ) {
    res.status(400).json({ error: 'Dữ liệu gửi lên không hợp lệ' });
    return;
  }

  if (env.nodeEnv !== 'test') {
    const message = err instanceof Error ? err.message : 'Unknown error';
    console.error('Server error:', message);
  }

  res
    .status(500)
    .json({ error: 'Đã xảy ra lỗi hệ thống, vui lòng thử lại' });
}
