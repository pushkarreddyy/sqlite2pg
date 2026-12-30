# Interactive DDL Playground

Paste any SQLite `CREATE TABLE` DDL below or load a preset to inspect exact type conversion (`src/type-mapper.ts`) and transaction output rules (`src/generator.ts`).

> **Note:** This runs purely client-side for DDL inspection. Use `npx sqlite2pg ./app.db` locally to introspect untyped columns from live data rows, encode binary BLOBs, and stream rows into PostgreSQL.

<DdlPlayground />
