# Umoja Community — Core Design Document

## 1. User Stories

1. As a visitor, I want to view all communities so that I can discover groups I may join.
2. As a visitor, I want to search communities by name so that I can quickly find a relevant group.
3. As a visitor, I want to view one community by its ID so that I can read its details.
4. As a member, I want to create a community so that people with shared interests can connect.
5. As a member, I want to see when a community was created so that I can understand its history.
6. As a community admin, I want to manage community information so that the community stays accurate.
7. As a member, I want to participate in community discussions and activities (planned for later modules).

## 2. Roles

The platform has two role levels:

- **Admin:** oversees the platform or a community, creates and updates community information, moderates participation, and manages membership.
- **Member:** discovers communities, views community details, joins communities, and participates in discussions and events.

Authorization and membership workflows will be added in later weeks. Week 1 exposes the basic community endpoints without authentication.

## 3. Entities

The five core entities are:

1. **User**
   - `id: string`
   - `name: string`
   - `email: string`
   - `passwordHash: string`
   - `role: 'admin' | 'member'`
   - `createdAt: Date`

2. **Community**
   - `id: string`
   - `name: string`
   - `description: string`
   - `type: 'public' | 'private' | 'organization'`
   - `createdAt: Date`

3. **Membership**
   - `id: string`
   - `userId: string`
   - `communityId: string`
   - `role: 'admin' | 'member'`
   - `joinedAt: Date`

4. **Post**
   - `id: string`
   - `communityId: string`
   - `authorId: string`
   - `content: string`
   - `createdAt: Date`
   - `updatedAt: Date`

5. **Event**
   - `id: string`
   - `communityId: string`
   - `title: string`
   - `description: string`
   - `startsAt: Date`
   - `createdBy: string`
   - `createdAt: Date`

## 4. API

All routes are prefixed with `/api`.

| Method | Endpoint | Description | Success |
|---|---|---|---|
| GET | `/api/communities` | List communities; optional `?search=name` filters by name | 200 |
| GET | `/api/communities/:id` | Get one community by ID | 200; 404 if absent |
| POST | `/api/communities` | Create a community | 201; 400 for invalid input |

### Create community request

```json
{
  "name": "Kakuma Learners",
  "description": "A community for people who enjoy learning.",
  "type": "public"
}
```

The response includes a generated UUID `id` and ISO-serializable `createdAt` timestamp.

## Architecture and Week 1 scope

The application uses a modular NestJS structure: the controller handles HTTP requests and delegates to the service; the service owns community operations and in-memory storage. The controller depends on the service contract, not on the storage implementation. In Week 2, the service's array can be replaced with MongoDB persistence without changing the controller.

**Week 1 limitation:** data is stored in a process-local array and is lost whenever the server restarts. Authentication, authorization, and the other four entities are documented for the wider system but are not implemented in this first module.
