import repo from '../repositories/incident.repository.js';

class IncidentService {
  getAll() {
    return repo.findAll();
  }

  create(data) {
    if (!data.description) throw new Error('La descripcion es obligatoria');
    return repo.create(data);
  }

  update(id, data) {
    return repo.update(id, data);
  }

  delete(id) {
    return repo.delete(id);
  }
}

export default new IncidentService();