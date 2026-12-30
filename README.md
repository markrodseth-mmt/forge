# Forge — Chapter 2 development starter

Work in progress; not yet runtime validated. Forge is a software factory for users requesting changes to their applications. You are developing Forge itself.

## Setup
Install Git and Docker with Compose v2. Clone this repository and open a terminal in its root.
```sh
git clone https://github.com/markrodseth-mmt/forge.git
cd forge
docker compose version
docker compose up --build -d
docker compose ps
```
Open http://localhost:8080. The queue should show three synthetic tasks, including a finished task awaiting review. The Ready for review label is intentionally absent. No external agent or credentials are needed.

## Checks
From the repository root:
```sh
docker compose exec api npm test
docker compose exec web npm test
docker compose exec web npm run test:acceptance
```
The first two suites should pass. The acceptance suite intentionally fails its positive label case until the Chapter 2 change is implemented. Its negative case should pass. These expectations are not yet verified in a running container.

## Reset
`docker compose down -v` deletes this project's local database volume and fixture changes. Use only for this disposable exercise. Then repeat startup. Inspect failures with `docker compose logs api web db`.

## Structure
- web: React/TypeScript queue
- api: Node API, PostgreSQL access and readiness policy
- db: synthetic fixtures
- compose.yaml: local services

This initial slice is not the complete software factory. Managed runner, isolated target checkout, independent gate and approval workflow remain to be implemented. No live integrations are enabled.
