import { NotFoundException } from '@nestjs/common';
import { CommunitiesService } from './communities.service';

describe('CommunitiesService', () => {
  let service: CommunitiesService;

  beforeEach(() => {
    service = new CommunitiesService();
  });

  describe('findAll', () => {
    it('should return an empty array when no communities exist', () => {
      expect(service.findAll()).toEqual([]);
    });

    it('should return all communities', () => {
      service.create({
        name: 'Technology Community',
        description: 'A community for technology enthusiasts.',
        type: 'Technology',
      });

      service.create({
        name: 'Sports Community',
        description: 'A community for sports enthusiasts.',
        type: 'Sports',
      });

      expect(service.findAll()).toHaveLength(2);
    });

    it('should filter communities by name', () => {
      service.create({
        name: 'Technology Community',
        description: 'A technology community.',
        type: 'Technology',
      });

      service.create({
        name: 'Sports Community',
        description: 'A sports community.',
        type: 'Sports',
      });

      expect(service.findAll('technology')).toHaveLength(1);
      expect(service.findAll('technology')[0].name).toBe(
        'Technology Community',
      );
    });

    it('should search without case sensitivity', () => {
      service.create({
        name: 'Technology Community',
        description: 'A technology community.',
        type: 'Technology',
      });

      expect(service.findAll('TECHNOLOGY')).toHaveLength(1);
    });
  });

  describe('findOne', () => {
    it('should return a community with the requested ID', () => {
      const created = service.create({
        name: 'Technology Community',
        description: 'A technology community.',
        type: 'Technology',
      });

      expect(service.findOne(created.id)).toEqual(created);
    });

    it('should throw NotFoundException when the ID does not exist', () => {
      expect(() => service.findOne('unknown-id')).toThrow(
        NotFoundException,
      );
    });
  });

  describe('create', () => {
    it('should create and store a new community', () => {
      const community = service.create({
        name: 'Technology Community',
        description: 'A technology community.',
        type: 'Technology',
      });

      expect(community.id).toBeDefined();
      expect(community.createdAt).toBeInstanceOf(Date);
      expect(community.name).toBe('Technology Community');
      expect(service.findAll()).toContainEqual(community);
    });

    it('should generate unique IDs for different communities', () => {
      const first = service.create({
        name: 'First Community',
        description: 'First description.',
        type: 'General',
      });

      const second = service.create({
        name: 'Second Community',
        description: 'Second description.',
        type: 'General',
      });

      expect(first.id).not.toBe(second.id);
    });
  });
});
