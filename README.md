# Umoja Community API

A NestJS REST API for the Umoja Community platform. Week 1 implements the Communities module with in-memory storage.

## Requirements
- Node.js 20 or later
- npm

## Setup
```bash
npm install
npm run start:dev
```
The server runs at `http://localhost:3000`; all routes use the global `/api` prefix.

## Endpoints
| Method | URL | Purpose |
|---|---|---|
| GET | `/api/communities` | List communities; supports `?search=term` |
| GET | `/api/communities/:id` | Get a community by ID (404 if missing) |
| POST | `/api/communities` | Create a community (201) |

Allowed types: `public`, `private`, and `organization`.

## Example requests
```bash
curl http://localhost:3000/api/communities
curl "http://localhost:3000/api/communities?search=kakuma"
curl http://localhost:3000/api/communities/COMMUNITY_ID
curl -X POST http://localhost:3000/api/communities -H "Content-Type: application/json" -d '{"name":"Kakuma Learners","description":"A learning community","type":"public"}'
```

## Verify
```bash
npm test
npm run test:e2e
npm run build
```
See [docs/design.md](docs/design.md) for the user stories, roles, five entities, and API design.

## Storage note
Week 1 uses an in-memory array. Data is cleared when the server restarts. The service is isolated behind the controller so its storage can be replaced with MongoDB in Week 2 without changing the controller.
