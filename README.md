# Forge: Chapter 2 development starter

Forge is an application for people who want to create and maintain their own applications using AI, without needing to be software engineers. In this book, you are the engineer developing Forge itself.

This starter shows a queue of three sample tasks. The tasks use fixed sample data (fixtures), not live agent runs. No external agent account, API key or production credentials are needed.

## Set up Forge

Install Git and Docker with Docker Compose v2. Open a terminal in the directory that contains your Personal Playbook folder, not inside that folder. Run:

```sh
git clone https://github.com/markrodseth-mmt/forge.git
cd forge
git switch -c chapter-02-exercise 8fc1ab25ce4f15a6af36b0b058f944f8645821e3
git rev-parse HEAD
```

Record the full commit ID printed by the last command in `evidence/forge/ch02-supervised-change.md` in your Personal Playbook, under **Date / starting revision**. This is the exact starting point you will return to later in Chapter 2. Work on your local `chapter-02-exercise` branch. You do not need to push changes to GitHub.

If you've already created your exercise branch, don't repeat the clone or branch creation.

## Start Forge

Make sure Docker is running. From the Forge repository root, run:

```sh
docker compose up --build -d
docker compose ps
```

Open http://localhost:8080 in your browser. You should see T-101 and T-102 with status Finished and T-103 with status Running. The Ready for review label is deliberately missing at this starting point.

## Run the existing tests (Activity 2.2)

From the Forge repository root:

```sh
docker compose exec api npm test
docker compose exec web npm test
```

The API suite should pass 5 tests and the web suite should pass 1 test. Keep the commands and results in your Playbook's Chapter 2 evidence record so you can compare them after making your change.

## Run the label checks (Activity 2.3)

From the same directory:

```sh
docker compose exec web npm run test:acceptance
```

At the starting point, the check named `ready proposal displays label` should fail because the label has not been implemented. The check named `unready proposal hides label` should pass. After the display change in Activity 2.6, both label checks should pass, and the existing tests must still pass.

## Stop and recover

To stop Forge without deleting your local sample database:

```sh
docker compose down
```

For the recovery exercise in Chapter 2, switch to the starting commit ID you recorded (a temporary detached checkout is appropriate here) and restart Forge using the startup commands above. After repeating the checks, stop Forge, switch back to `chapter-02-exercise`, and restart it. Your committed change remains on that branch.

If the containers fail to start, inspect their logs with `docker compose logs api web db`. Use `docker compose down -v` only if you deliberately want to delete this exercise's disposable database volume and recreate the sample data. It is not required for the normal recovery exercise.

## Repository structure

- `web/`: React/TypeScript task queue
- `api/`: Node API, PostgreSQL access and readiness rule
- `db/`: fixed sample data
- `compose.yaml`: local development services
- `AGENTS.md`: instructions for coding agents working on Forge

This is the Chapter 2 starting point, not the complete Forge application. The managed task runner, isolated target checkout and approval workflow will be developed later. Do not add live integrations to this exercise.

## Starter validation

The original Chapter 2 starter was validated by [GitHub Actions run 52749617312](https://github.com/markrodseth-mmt/forge/actions/runs/52749617312). The versioned `chapter-02-v11.1` checkpoint points to commit `8fc1ab25ce4f15a6af36b0b058f944f8645821e3` and preserves its application code, sample data and tests while correcting the setup instructions and CI workflow. Starter-validation refs expect the intentional label failure; ordinary exercise branches and pull requests expect both label checks to pass after the change.
