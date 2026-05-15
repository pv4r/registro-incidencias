import Fastify from 'fastify';
import cors from '@fastify/cors';
import incidentRoutes from './src/routes/incident.routes.js';

const fastify = Fastify({ logger: true });

fastify.register(cors, { origin: '*', methods: '*' });
fastify.register(incidentRoutes, { prefix: '/api/incidents' });

try {
  await fastify.listen({ port: 3000, host: '0.0.0.0' });
} catch (err) {
  fastify.log.error(err);
  process.exit(1);
}