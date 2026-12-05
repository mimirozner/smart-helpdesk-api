# smart-helpdesk-api

# Project Instructions – Smart Helpdesk API

## 1. Project Overview
This project is a REST API built with Node.js and Express.
It manages two entities:
- Categories
- Tickets

Data is stored in in-memory arrays inside the repositories.
No database is used.

The project uses JavaScript ES Modules.
The package.json must contain "type": "module".

## 2. Architecture – Mandatory Layers

The project must follow this structure:

- Routes: Define API endpoints and connect them to middleware and controllers.
- Middlewares: Handle request validation and other request processing.
- Controllers: Handle HTTP requests and responses only.
- Services: Contain business logic and business validation.
- Repositories: Handle all data access and in-memory arrays.
- Schemas: Define request structure validation using Zod.
- Docs: Contain the OpenAPI Swagger documentation.

Each layer must have a clear responsibility.
Do not put business logic inside controllers.
Do not access repository data directly from controllers.

## 3. Zod Validation – Mandatory Rules

All request body structure validation must be performed using Zod schemas.

- Create separate schemas for POST and PUT.
- Use a generic validate middleware.
- Validation middleware must run before the controller.
- Invalid input must return HTTP 400.
- Validation errors must be handled by the global error handler.
- Controllers must never perform manual schema validation.
- Services must not perform structural validation.

## 4. Business Logic

Business rules must be implemented in the Service layer.

Examples:
- A ticket must reference an existing category.
- A category cannot be deleted while tickets are assigned to it.
- New tickets must start with status "open".
- Ticket priorities: low, medium, high.
- Ticket statuses: open, in_progress, resolved.

Business errors must use the AppError class.

## 5. Error Handling

- Use a centralized AppError class.
- Use one global errorHandler middleware.
- Do not use try/catch inside controllers.
- All errors must be passed to the global error handler.
- Return consistent JSON error responses.
- Handle unknown routes with HTTP 404.
- Validation errors must return HTTP 400.

## 6. Application Structure

Keep app.js and server.js separate.

- app.js: Configure Express, middleware and routes.
- server.js: Start the HTTP server and load environment variables.
- Use dotenv and PORT from .env.
- Include .env.example.
- Never commit .env or node_modules.

## 7. Swagger / OpenAPI Synchronization – Mandatory!

The file src/docs/openapi.json must always match the actual API implementation.

Whenever any route or Zod schema changes:

1. Inspect the updated routes and schemas.
2. Update openapi.json accordingly.
3. Include request fields, required fields and optional fields.
4. Include enum values and default values.
5. Document successful responses and error responses (400 and 404).
6. Ensure Swagger UI at /api-docs reflects the latest API.

Never leave Swagger documentation outdated.

## 8. AI Working Rules

- Work in small, clearly defined steps.
- Do not generate the entire project in one prompt.
- Before changing files, explain what will be changed.
- Explain the purpose of every important file and code section.
- Follow the existing architecture.
- Do not introduce unnecessary dependencies.
- Do not silently change existing functionality.
- Explain any errors and how they are fixed.

## 9. Project Documentation

Document the development process in the ai-log/ directory.

Each stage must include:
- The task performed.
- The prompt given to the AI.
- The files created or modified.
- A short explanation of the result.

