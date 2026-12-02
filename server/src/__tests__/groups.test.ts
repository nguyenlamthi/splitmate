import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../app.js';
import { prisma } from '../lib/prisma.js';

interface GroupResponse {
  id: string;
  name: string;
  inviteCode: string;
  createdAt: string;
  updatedAt: string;
}

const app = createApp();

function deployTestMigrations(): void {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const serverRoot = path.resolve(__dirname, '../..');
  const require = createRequire(import.meta.url);
  const prismaPkgPath = require.resolve('prisma/package.json');
  const prismaPkg = JSON.parse(fs.readFileSync(prismaPkgPath, 'utf8')) as {
    bin: string | { prisma: string };
  };
  const binRel =
    typeof prismaPkg.bin === 'string' ? prismaPkg.bin : prismaPkg.bin.prisma;
  const prismaBin = path.resolve(path.dirname(prismaPkgPath), binRel);

  const result = spawnSync(process.execPath, [prismaBin, 'migrate', 'deploy'], {
    cwd: serverRoot,
    env: {
      ...process.env,
      DATABASE_URL: process.env.DATABASE_URL ?? 'file:./test.db',
    },
    encoding: 'utf8',
  });

  if (result.status !== 0) {
    throw new Error(
      `Prisma migrate deploy failed: ${result.stderr || result.stdout}`,
    );
  }
}

beforeAll(() => {
  deployTestMigrations();
});

beforeEach(async () => {
  await prisma.group.deleteMany();
});

afterAll(async () => {
  await prisma.$disconnect();
});

describe('Group API (M1 US-01)', () => {
  it('returns health status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });

  it('lists empty groups initially and returns newest first', async () => {
    const emptyRes = await request(app).get('/api/groups');
    expect(emptyRes.status).toBe(200);
    expect(emptyRes.body).toEqual([]);

    const older = await prisma.group.create({
      data: {
        name: 'Nhóm cũ',
        inviteCode: 'OLDER123',
        createdAt: new Date('2026-01-01T10:00:00.000Z'),
      },
    });
    const newer = await prisma.group.create({
      data: {
        name: 'Nhóm mới',
        inviteCode: 'NEWER123',
        createdAt: new Date('2026-01-02T10:00:00.000Z'),
      },
    });

    const listRes = await request(app).get('/api/groups');
    expect(listRes.status).toBe(200);
    const items = listRes.body as GroupResponse[];
    expect(items).toHaveLength(2);
    expect(items[0].id).toBe(newer.id);
    expect(items[1].id).toBe(older.id);
  });

  it('creates a group with trimmed name and auto-generated unique inviteCode', async () => {
    const res1 = await request(app)
      .post('/api/groups')
      .send({ name: '  Đà Lạt 3N2Đ  ' });

    expect(res1.status).toBe(201);
    const group1 = res1.body as GroupResponse;
    expect(group1.id).toBeTruthy();
    expect(group1.name).toBe('Đà Lạt 3N2Đ');
    expect(group1.inviteCode).toMatch(/^[A-Z2-9]{8}$/);
    expect(group1.createdAt).toBeTruthy();
    expect(group1.updatedAt).toBeTruthy();

    const res2 = await request(app)
      .post('/api/groups')
      .send({ name: 'Phú Quốc 4N3Đ' });
    expect(res2.status).toBe(201);
    const group2 = res2.body as GroupResponse;
    expect(group2.inviteCode).not.toBe(group1.inviteCode);
  });

  it('accepts an exact 80-character group name', async () => {
    const exact80 = 'A'.repeat(80);
    const res = await request(app).post('/api/groups').send({ name: exact80 });
    expect(res.status).toBe(201);
    expect((res.body as GroupResponse).name).toBe(exact80);
  });

  it('returns 400 with Vietnamese error for invalid POST payloads', async () => {
    const invalidPayloads: unknown[] = [
      { name: '' },
      { name: '    ' },
      { name: 'A'.repeat(81) },
      {},
      { name: 12345 },
      [],
    ];

    for (const payload of invalidPayloads) {
      const res = await request(app).post('/api/groups').send(payload as object);
      expect(res.status).toBe(400);
      expect(typeof (res.body as { error?: unknown }).error).toBe('string');
      expect((res.body as { error: string }).error.length).toBeGreaterThan(0);
    }

    const malformedRes = await request(app)
      .post('/api/groups')
      .set('Content-Type', 'application/json')
      .send('{"name": ');
    expect(malformedRes.status).toBe(400);
    expect(typeof (malformedRes.body as { error?: unknown }).error).toBe(
      'string',
    );
  });

  it('gets a group by id and returns 404 when missing', async () => {
    const created = await request(app)
      .post('/api/groups')
      .send({ name: 'Vũng Tàu cuối tuần' });
    const createdGroup = created.body as GroupResponse;

    const foundRes = await request(app).get(`/api/groups/${createdGroup.id}`);
    expect(foundRes.status).toBe(200);
    expect((foundRes.body as GroupResponse).name).toBe('Vũng Tàu cuối tuần');

    const missingRes = await request(app).get('/api/groups/non-existent-id');
    expect(missingRes.status).toBe(404);
    expect(missingRes.body).toEqual({ error: 'Không tìm thấy nhóm' });
  });

  it('renames a group via PUT and handles 400 and 404', async () => {
    const created = await request(app)
      .post('/api/groups')
      .send({ name: 'Hà Giang' });
    const createdGroup = created.body as GroupResponse;

    const updatedRes = await request(app)
      .put(`/api/groups/${createdGroup.id}`)
      .send({ name: '  Hà Giang mùa hoa  ' });
    expect(updatedRes.status).toBe(200);
    const updatedGroup = updatedRes.body as GroupResponse;
    expect(updatedGroup.name).toBe('Hà Giang mùa hoa');
    expect(updatedGroup.inviteCode).toBe(createdGroup.inviteCode);

    const invalidRes = await request(app)
      .put(`/api/groups/${createdGroup.id}`)
      .send({ name: '   ' });
    expect(invalidRes.status).toBe(400);
    expect(typeof (invalidRes.body as { error?: unknown }).error).toBe('string');

    const notFoundRes = await request(app)
      .put('/api/groups/missing-id')
      .send({ name: 'Tên hợp lệ' });
    expect(notFoundRes.status).toBe(404);
    expect(notFoundRes.body).toEqual({ error: 'Không tìm thấy nhóm' });
  });

  it('deletes a group via DELETE and returns 404 thereafter', async () => {
    const created = await request(app)
      .post('/api/groups')
      .send({ name: 'Sapa' });
    const createdGroup = created.body as GroupResponse;

    const deleteRes = await request(app).delete(
      `/api/groups/${createdGroup.id}`,
    );
    expect(deleteRes.status).toBe(200);
    expect(deleteRes.body).toEqual({ message: 'Đã xóa nhóm thành công' });

    const afterGetRes = await request(app).get(
      `/api/groups/${createdGroup.id}`,
    );
    expect(afterGetRes.status).toBe(404);

    const deleteMissingRes = await request(app).delete(
      `/api/groups/${createdGroup.id}`,
    );
    expect(deleteMissingRes.status).toBe(404);
    expect(deleteMissingRes.body).toEqual({ error: 'Không tìm thấy nhóm' });
  });
});
