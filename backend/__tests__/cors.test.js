process.env.NODE_ENV = 'test';

const request = require('supertest');
const { app } = require('../server');

describe('CORS policy', () => {
  it('allows requests from the configured frontend origin', async () => {
    const response = await request(app)
      .options('/api/auth/signup')
      .set('Origin', 'https://nextpense.netlify.app')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.status).toBe(204);
    expect(response.headers['access-control-allow-origin']).toBe('https://nextpense.netlify.app');
  });

  it('rejects requests from unapproved origins with a 403', async () => {
    const response = await request(app)
      .options('/api/auth/signup')
      .set('Origin', 'https://evil.example')
      .set('Access-Control-Request-Method', 'POST');

    expect(response.status).toBe(403);
    expect(response.body.message).toBe('Not allowed by CORS');
  });
});
