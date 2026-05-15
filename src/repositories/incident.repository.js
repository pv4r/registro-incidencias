class IncidentRepository {
    constructor() {
      this.incidents = [];
      this.idCounter = 1;
    }

    findAll() {
      return this.incidents;
    }

    findById(id) {
      return this.incidents.find(t => t.id === id);
    }

    create(data) {
      const newIncident = { id: this.idCounter++, ...data, completed: false };
      this.incidents.push(newIncident);
      return newIncident;
    }

    update(id, data) {
      const index = this.incidents.findIndex(t => t.id === id);
      if (index === -1) return null;
      this.incidents[index] = { ...this.incidents[index], ...data, id };
      return this.incidents[index];
    }

    delete(id) {
      const index = this.incidents.findIndex(t => t.id === id);
      if (index === -1) return false;
      this.incidents.splice(index, 1);
      return true;
    }
  }

export default new IncidentRepository();