import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('Communities API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = moduleRef.createNestApplication();
    app.setGlobalPrefix('api');
    await app.init();
  });

  afterAll(async () => app.close());

  it('creates, lists, searches, and retrieves communities', async () => {
    const created = await request(app.getHttpServer())
      .post('/api/communities')
      .send({ name: 'Kakuma Learners', description: 'A community for learners', type: 'public' })
      .expect(201);

    expect(created.body.id).toBeDefined();
    expect(created.body.createdAt).toBeDefined();
    await request(app.getHttpServer()).get('/api/communities').expect(200);

    const search = await request(app.getHttpServer())
      .get('/api/communities?search=kakuma')
      .expect(200);
    expect(search.body.some((item: { id: string }) => item.id === created.body.id)).toBe(true);

    await request(app.getHttpServer()).get(`/api/communities/${created.body.id}`).expect(200);
  });

  it('returns 400 for invalid community input', async () => {
    await request(app.getHttpServer()).post('/api/communities').send({ name: '' }).expect(400);
  });

  it('returns 404 when a community does not exist', async () => {
    await request(app.getHttpServer()).get('/api/communities/does-not-exist').expect(404);
  });
});