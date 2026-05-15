import service from '../services/Incident.service.js';

class IncidentController {
  async getAll(request, reply) {
    return service.getAll();
  }

  async create(request, reply) {
    try {
      const newIncident = service.create(request.body);
      reply.code(201).send(newIncident);
    } catch (e) {
      reply.code(400).send({ error: e.message });
    }
  }

  async update(request, reply) {
    const id = parseInt(request.params.id);
    const updated = service.update(id, request.body);
    if (!updated) return reply.code(404).send({ error: 'Incidente no encontrado' });
    return updated;
  }

  async delete(request, reply) {
    const id = parseInt(request.params.id);
    const ok = service.delete(id);
    if (!ok) return reply.code(404).send({ error: 'Incidente no encontrado' });
    reply.code(204).send();
  }
}

export default new IncidentController();
