import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { profile } from './profile';

type Bindings = {
  CORS_ORIGIN?: string;
};

const defaultAllowedOrigins = ['*'];

const getAllowedOrigins = (configuredOrigin?: string) => {
  const configuredOrigins = configuredOrigin
    ?.split(',')
    .map((value) => value.trim())
    .filter(Boolean);

  return configuredOrigins?.length ? configuredOrigins : defaultAllowedOrigins;
};

const app = new Hono<{ Bindings: Bindings }>();

app.use(
  '*',
  cors({
    origin: (origin, c) => {
      const allowedOrigins = getAllowedOrigins(c.env?.CORS_ORIGIN);

      if (allowedOrigins.includes('*')) {
        return '*';
      }

      if (!origin) {
        return allowedOrigins[0];
      }

      return allowedOrigins.includes(origin) ? origin : allowedOrigins[0];
    },
  }),
);

app.get('/', (c) =>
  c.json({
    name: 'cv-api',
    endpoints: ['/health', '/profile'],
  }),
);

app.get('/health', (c) =>
  c.json({
    service: 'cv-api',
    status: 'ok',
    timestamp: new Date().toISOString(),
  }),
);

app.get('/profile', (c) => c.json(profile));

app.post('/contact', (c) =>
  c.json(
    {
      error: 'Contact endpoint is not configured yet',
    },
    501,
  ),
);

app.notFound((c) =>
  c.json(
    {
      error: 'Not found',
    },
    404,
  ),
);

app.onError((error, c) => {
  console.error(error);

  return c.json(
    {
      error: 'Internal server error',
    },
    500,
  );
});

export type AppType = typeof app;

export default app;
