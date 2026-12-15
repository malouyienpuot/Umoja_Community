import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { Community, CommunityType } from './community.model';

export interface CreateCommunityDto {
  name: string;
  description: string;
  type: CommunityType;
}

@Injectable()
export class CommunitiesService {
  // Week 1 storage: in-memory only. Week 2 can replace this with MongoDB
  // while keeping the controller contract unchanged.
  private readonly communities: Community[] = [];

  findAll(search?: string): Community[] {
    if (!search?.trim()) return [...this.communities];

    const term = search.trim().toLocaleLowerCase();
    return this.communities.filter((community) =>
      community.name.toLocaleLowerCase().includes(term),
    );
  }

  findOne(id: string): Community {
    const community = this.communities.find((item) => item.id === id);
    if (!community) {
      throw new NotFoundException(`Community with id "${id}" was not found`);
    }
    return community;
  }

  create(input: CreateCommunityDto): Community {
    const community: Community = {
      id: randomUUID(),
      name: input.name.trim(),
      description: input.description.trim(),
      type: input.type,
      createdAt: new Date(),
    };
    this.communities.push(community);
    return community;
  }
}