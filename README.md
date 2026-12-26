
# Full Stack Software Engineering

​

My learning repository for the Full Stack Software Engineering specialization.

​

## Week 1: Umoja Community

​

Umoja Community is a community-platform backend built with NestJS and TypeScript.

​

### Current features

​

- List all communities.

- Search communities by name.

- Retrieve a community by ID.

- Create a new community.

- Return a 404 response when a community is not found.

​

Community records are currently stored in memory. They will be moved to a database in a later development phase.

​

### Design document

​

See [docs/design.md](docs/design.md) for the user stories, roles, entities, and API endpoint design.

​

## Project setup

​

Install the dependencies:

​


npm install

​

## Run the application

​


# Development

npm run start

​

# Watch mode

npm run start:dev

​

# Production

npm run start:prod

​


The API uses the global `/api` prefix.

​

### Community API endpoints

​

| Method | Endpoint | Description |

|---|---|---|

| GET | `/api/communities` | List communities |

| GET | `/api/communities?search=technology` | Search communities |

| GET | `/api/communities/:id` | Get one community |

| POST | `/api/communities` | Create a community |

​

## Run tests

​


npm run test

npm run test:e2e

npm run test:cov

​


## Observability

 

This project includes NestJS Observe instrumentation. To connect an Observe account, visit:

https://observe.nestjs.com

​

Do not commit application credentials or `.env` files.

​

## NestJS resources

​

- Documentation: https://docs.nestjs.com

- NestJS GitHub: https://github.com/nestjs/nest

- NestJS courses: https://courses.nestjs.com

​

## License

 

This project uses the NestJS framework, which is licensed under the MIT License.

