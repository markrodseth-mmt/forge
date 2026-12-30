# Forge — Chapter 2 development starter

Automated clean-checkout validation passed on 30 December 2026. Manual browser rehearsal remains outstanding. Forge is a software factory for users requesting changes to their applications. You are developing Forge itself.

## Setup
Install Git and Docker with Compose v2. Clone this repository and open a terminal in its root.
```sh
git clone https://github.com/markrodseth-mmt/forge.git
cd forge
git checkout 9e9a245d7cda255136fe13b0ddde89753868ebc9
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
The first two suites should pass. The acceptance suite intentionally fails its positive label case until the Chapter 2 change is implemented. Its negative case should pass. These expectations were confirmed by GitHub Actions run 52749617312.

## Reset
`docker compose down -v` deletes this project's local database volume and fixture changes. Use only for this disposable exercise. Then repeat startup. Inspect failures with `docker compose logs api web db`.

## Structure
- web: React/TypeScript queue
- api: Node API, PostgreSQL access and readiness policy
- db: synthetic fixtures
- compose.yaml: local services

This initial slice is not the complete software factory. Managed runner, isolated target checkout, independent gate and approval workflow remain to be implemented. No live integrations are enabled.

## Chapter 2 checkpoint

Branch `chapter-02-start` points to the validated commit `9e9a245d7cda255136fe13b0ddde89753868ebc9`. Use the commit above for an immutable starting point. [Validation run](https://github.com/markrodseth-mmt/forge/actions/runs/52749617312).
