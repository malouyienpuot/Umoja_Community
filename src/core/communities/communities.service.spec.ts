import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  it('creates and returns a community with generated fields', () => {
    const created = service.create({
      name: 'Kakuma Learners',
      description: 'A learning community',
      type: 'public',
    });
    expect(created.id).toBeDefined();
    expect(created.createdAt).toBeInstanceOf(Date);
    expect(service.findOne(created.id)).toEqual(created);
  });

  it('filters communities by name without case sensitivity', () => {
    service.create({ name: 'Green Youth', description: 'Youth group', type: 'public' });
    service.create({ name: 'Health Circle', description: 'Health group', type: 'private' });
    expect(service.findAll('green')).toHaveLength(1);
    expect(service.findAll('GREEN')[0].name).toBe('Green Youth');
  });

  it('throws NotFoundException for an unknown id', () => {
    expect(() => service.findOne('missing-id')).toThrow(NotFoundException);
  });
});