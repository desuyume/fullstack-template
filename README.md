# Fullstack template

# Development

## Run template

- Clone repository

```bash
git clone https://github.com/desuyume/fullstack-template.git
```

- Create a .env file and transfer the data from .env.example into it

- Install dependencies

```bash
pnpm install
```

- Run needed services (Postgres)

```bash
docker compose -f docker-compose.dev.yml up -d
```

- Migrations

```bash
pnpm db:migrate
```

- Start dev mode

```bash
pnpm run dev
```

- Visit https://localhost:3000

```

```
