import { Prisma } from '@prisma/client';
import { Router, type NextFunction, type Request, type Response } from 'express';
import { generateInviteCode } from '../lib/inviteCode.js';
import { prisma } from '../lib/prisma.js';
import { parseGroupPayload } from '../schemas/group.schema.js';

const MAX_INVITE_RETRIES = 5;

export const groupsRouter = Router();

groupsRouter.get(
  '/',
  async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const groups = await prisma.group.findMany({
        orderBy: { createdAt: 'desc' },
      });
      res.status(200).json(groups);
    } catch (err) {
      next(err);
    }
  },
);

groupsRouter.get(
  '/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      const group = await prisma.group.findUnique({
        where: { id: req.params.id },
      });
      if (!group) {
        res.status(404).json({ error: 'Không tìm thấy nhóm' });
        return;
      }
      res.status(200).json(group);
    } catch (err) {
      next(err);
    }
  },
);

groupsRouter.post(
  '/',
  async (req: Request, res: Response, next: NextFunction) => {
    const parsed = parseGroupPayload(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    try {
      for (let attempt = 0; attempt < MAX_INVITE_RETRIES; attempt += 1) {
        try {
          const group = await prisma.group.create({
            data: {
              name: parsed.data.name,
              inviteCode: generateInviteCode(),
            },
          });
          res.status(201).json(group);
          return;
        } catch (err) {
          const isUniqueCollision =
            err instanceof Prisma.PrismaClientKnownRequestError &&
            err.code === 'P2002';
          if (!isUniqueCollision || attempt === MAX_INVITE_RETRIES - 1) {
            throw err;
          }
        }
      }
    } catch (err) {
      next(err);
    }
  },
);

groupsRouter.put(
  '/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    const parsed = parseGroupPayload(req.body);
    if (!parsed.success) {
      res.status(400).json({ error: parsed.error });
      return;
    }

    try {
      const group = await prisma.group.update({
        where: { id: req.params.id },
        data: { name: parsed.data.name },
      });
      res.status(200).json(group);
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        res.status(404).json({ error: 'Không tìm thấy nhóm' });
        return;
      }
      next(err);
    }
  },
);

groupsRouter.delete(
  '/:id',
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      await prisma.group.delete({
        where: { id: req.params.id },
      });
      res.status(200).json({ message: 'Đã xóa nhóm thành công' });
    } catch (err) {
      if (
        err instanceof Prisma.PrismaClientKnownRequestError &&
        err.code === 'P2025'
      ) {
        res.status(404).json({ error: 'Không tìm thấy nhóm' });
        return;
      }
      next(err);
    }
  },
);
