
## SQL-EDU UI/UX Prototype Design

SQL-EDU оқу платформасының UI/UX прототипі (Vite + React). Жоба ішінде Prisma ORM арқылы SQLite дерекқоры қосылған (модельдер: `User`, `Category`, `Course`).

## Іске қосу

Алдымен тәуелділіктерді орнатыңыз:

```bash
npm i
```

Dev сервер:

```bash
npm run dev
```

## Database (SQLite + Prisma)

Миграция және Prisma Client генерациясы:

```bash
npm run prisma:migrate
npm run prisma:generate
```

Prisma Studio:

```bash
npm run prisma:studio
```
  