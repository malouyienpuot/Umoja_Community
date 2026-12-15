import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { CommunitiesService, CreateCommunityDto } from './communities.service';
import { CommunityType } from './community.model';

@Controller('communities')
export class CommunitiesController {
  constructor(private readonly communitiesService: CommunitiesService) {}

  @Get()
  findAll(@Query('search') search?: string) {
    return this.communitiesService.findAll(search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.communitiesService.findOne(id);
  }

  @Post()
  create(@Body() body: CreateCommunityDto) {
    if (
      !body ||
      typeof body.name !== 'string' ||
      !body.name.trim() ||
      typeof body.description !== 'string' ||
      !body.description.trim() ||
      !['public', 'private', 'organization'].includes(body.type)
    ) {
      throw new BadRequestException(
        'name, description, and a valid type (public, private, organization) are required',
      );
    }
    return this.communitiesService.create({
      name: body.name,
      description: body.description,
      type: body.type as CommunityType,
    });
  }
}