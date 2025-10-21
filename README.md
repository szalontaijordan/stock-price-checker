# Stock price checker

Set environment variables
```
FINNHUB_API_KEY=<api key>
POSTGRES_USER=<user>
POSTGRES_PASSWORD=<password>
POSTGRES_DB=<db>

# run locally without docker
DATABASE_URL="postgresql://<user>:<pw>@localhost:5432/<db>?schema=public"
```

## Development

```
npm install
npx prisma generate

(migrate)

npm run dev
```

## Start

```
docker-compose up
```