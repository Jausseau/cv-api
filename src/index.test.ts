import { describe, expect, it } from 'vitest';
import app from './index';
import { profile, type Profile } from './profile';

type HealthResponse = {
  service: string;
  status: string;
  timestamp: string;
};

type ErrorResponse = {
  error: string;
};

describe('cv-api', () => {
  it('returns a health response', async () => {
    const response = await app.request('/health');
    const body = (await response.json()) as HealthResponse;

    expect(response.status).toBe(200);
    expect(body).toMatchObject({
      service: 'cv-api',
      status: 'ok',
    });
    expect(typeof body.timestamp).toBe('string');
  });

  it('returns the profile payload', async () => {
    const response = await app.request('/profile');
    const body = (await response.json()) as Profile;

    expect(response.status).toBe(200);
    expect(body).toMatchObject({
      name: profile.name,
      role: profile.role,
    });
    expect(Array.isArray(body.experience)).toBe(true);
    expect(Array.isArray(body.skills)).toBe(true);
  });

  it('returns a structured not found response', async () => {
    const response = await app.request('/missing');
    const body = (await response.json()) as ErrorResponse;

    expect(response.status).toBe(404);
    expect(body).toEqual({
      error: 'Not found',
    });
  });
});
