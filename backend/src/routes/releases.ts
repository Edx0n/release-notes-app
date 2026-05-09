import { FastifyInstance } from 'fastify';
import * as service from '../services/releaseService.js';
import { ReleaseSchema } from '../schemas/release.js';
export default async function (fastify: FastifyInstance) {
  fastify.get('/', () => service.getAll());
  fastify.get('/:id', (req, reply) => {
    const entry = service.getById((req.params as {id: string}).id);
    return entry ? entry : reply.status(404).send();
  });
  fastify.post('/', (req, reply) => {
    const data = ReleaseSchema.parse(req.body);
    return reply.status(201).send(service.create(data));
  });
  fastify.delete('/:id', (req, reply) => {
    service.remove((req.params as {id: string}).id);
    return reply.status(204).send();
  });
}