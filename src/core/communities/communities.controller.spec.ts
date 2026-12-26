import { Test, TestingModule } from '@nestjs/testing';
import { CommunitiesController } from './communities.controller';
import { CommunitiesService } from './communities.service';

describe('CommunitiesController', () => {
  let controller: CommunitiesController;
  let service: CommunitiesService;

  const mockCommunity = {
    id: 'community-123',
    name: 'Technology Community',
    description: 'A community for technology enthusiasts.',
    type: 'Technology',
    createdAt: new Date('2026-12-26T10:00:00Z'),
  };

  const mockCommunitiesService = {
    findAll: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
  };

  beforeEach(async () => {
    jest.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CommunitiesController],
      providers: [
        {
          provide: CommunitiesService,
          useValue: mockCommunitiesService,
        },
      ],
    }).compile();

    controller = module.get<CommunitiesController>(CommunitiesController);
    service = module.get<CommunitiesService>(CommunitiesService);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all communities', () => {
      mockCommunitiesService.findAll.mockReturnValue([mockCommunity]);

      expect(controller.findAll()).toEqual([mockCommunity]);
      expect(service.findAll).toHaveBeenCalledWith(undefined);
    });

    it('should pass the search query to the service', () => {
      mockCommunitiesService.findAll.mockReturnValue([mockCommunity]);

      expect(controller.findAll('technology')).toEqual([mockCommunity]);
      expect(service.findAll).toHaveBeenCalledWith('technology');
    });
  });

  describe('findOne', () => {
    it('should return the requested community', () => {
      mockCommunitiesService.findOne.mockReturnValue(mockCommunity);

      expect(controller.findOne('community-123')).toEqual(mockCommunity);
      expect(service.findOne).toHaveBeenCalledWith('community-123');
    });
  });

  describe('create', () => {
    it('should pass the new community data to the service', () => {
      const newCommunityData = {
        name: 'Technology Community',
        description: 'A community for technology enthusiasts.',
        type: 'Technology',
      };

      mockCommunitiesService.create.mockReturnValue(mockCommunity);

      expect(controller.create(newCommunityData)).toEqual(mockCommunity);
      expect(service.create).toHaveBeenCalledWith(newCommunityData);
    });
  });
});
