# Quickstart & Tool Comparison

Migrate local SQLite, LibSQL, or Turso databases directly into PostgreSQL, Supabase, Neon, or AWS RDS with zero C/Lisp compiler dependencies.

## Basic Usage

::: code-group

```bash [PostgreSQL Output]
npx sqlite2pg ./app.db -o migration.sql
psql "$DATABASE_URL" < migration.sql
```

```bash [Supabase Target]
npx sqlite2pg ./app.db -o migration.sql --target supabase
```

```bash [Direct Live Stream]
npx sqlite2pg ./app.db --conn "postgres://postgres:password@db.supabase.co:5432/postgres"
```

```bash [Schema Dry-Run]
npx sqlite2pg ./app.db --dry-run --verbose
```

:::

## Why `sqlite2pg` vs Alternatives

| Migration Edge Case | Raw `sqlite3 .dump` | `pgloader` | `sqlite2pg` |
| :--- | :--- | :--- | :--- |
| **`AUTOINCREMENT` Syntax** | Fails in Postgres | Requires custom config | Maps to `BIGSERIAL` or `IDENTITY` |
| **Foreign Key Load Order** | Breaks on insert order | Complex setup | Defers constraints after data load |
| **Sequence Synchronization** | Stale counters on insert | Inconsistent | Auto-runs `setval` per table |
| **Boolean `0`/`1` & Dates** | Type mismatch errors | Partial | Normalizes to `TRUE`/`FALSE` & `TIMESTAMPTZ` |
| **Supabase Extensions & RLS** | Unsupported | Unsupported | Built-in with `--target supabase` |
| **Runtime Requirement** | Shell scripts | Common Lisp (`sbcl`) | Node.js `>= 22.5.0` native SQLite |
