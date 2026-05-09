# Release Notes

![badge0](https://img.shields.io/badge/Node.js-20-339933?logo=nodedotjs&logoColor=white)
![badge1](https://img.shields.io/badge/Fastify-4-000000?logo=fastify&logoColor=white)
![badge2](https://img.shields.io/badge/TypeScript-5-3178c6?logo=typescript&logoColor=white)

## Overview
A robust release-notes management system for tracking product versions and changes.

## Features
- Manage product versions
- Categorize entries (Feature, Fix, Breaking)
- Markdown support
- Public changelog API

## Tech Stack
- Node.js 20
- Fastify
- TypeScript
- Zod (Validation)

## Getting Started
1. `npm install`
2. `npm run dev`

## Project Structure
- `src/index.ts`: Entry point
- `src/app.ts`: Fastify setup
- `src/routes/`: API controllers
- `src/services/`: Logic layer
- `src/store/`: In-memory data

## Available Scripts
- `npm run dev`: Hot-reload development
- `npm run build`: Compile to dist
- `npm run start`: Production execution

## License
MIT

## Author
Built by [@Edx0n](https://github.com/Edx0n)