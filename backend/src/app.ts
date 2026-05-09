import fastify from 'fastify';
import releaseRoutes from './routes/releases.js';
export const build = () => {
  const app = fastify();
  app.register(releaseRoutes, { prefix: '/api/releases' });
  return app;
};