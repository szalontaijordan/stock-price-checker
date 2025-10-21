FROM node:22-alpine

COPY package*.json ./
COPY prisma ./prisma

RUN npm install
RUN npx prisma generate

COPY src ./src
COPY tsconfig.json ./
COPY generated ./generated

RUN npm run build

CMD ["sh", "-c", "npx prisma migrate deploy && node dist/index.js"]
