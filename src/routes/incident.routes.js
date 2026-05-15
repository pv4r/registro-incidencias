import ctrl from '../controllers/incident.controller.js';

export default async function (fastify) {
  fastify.get('/', ctrl.getAll);
  fastify.post('/', ctrl.create);
  fastify.put('/:id', ctrl.update);
  fastify.delete('/:id', ctrl.delete);
}
