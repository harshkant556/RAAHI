import request from 'supertest';
import app from '../src/app.js';

describe('GET /api/health', () => {
  it('should return 200 and operational status', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toEqual(200);
    expect(res.body.status).toEqual('success');
    expect(res.body.message).toEqual('RAAHI Backend API is operational');
  });

  it('should return 404 for unknown routes', async () => {
    const res = await request(app).get('/api/unknown-endpoint');
    expect(res.statusCode).toEqual(404);
    expect(res.body.status).toEqual('error');
  });
});
