---
layout: home

hero:
  name: "sqlite2pg"
  text: "SQLite to PostgreSQL & Supabase Migrator"
  tagline: "Zero-config Node.js 22.5+ CLI that turns SQLite, LibSQL, and Turso schemas into typed PostgreSQL DDL, deferred foreign keys, synchronized sequences, and Supabase RLS migrations."
  actions:
    - theme: brand
      text: Try DDL Playground
      link: /playground
    - theme: alt
      text: Quickstart & CLI
      link: /guide
    - theme: alt
      text: View on GitHub
      link: https://github.com/pushkarreddyy/sqlite2pg

features:
  - title: Strict Type & Expression Mapping
    details: Maps INTEGER PRIMARY KEY to BIGSERIAL or SQL IDENTITY, TINYINT(1) to BOOLEAN, DATETIME to TIMESTAMPTZ, BLOB to BYTEA, and datetime('now') to NOW().
  - title: Safe Foreign Key & Sequence Ordering
    details: Inserts data before applying ALTER TABLE foreign keys and executes setval() via pg_get_serial_sequence() so the very next INSERT never hits duplicate key errors.
  - title: Native Supabase Target Mode
    details: Pass --target supabase to emit uuid-ossp, pgcrypto, and ENABLE ROW LEVEL SECURITY per table automatically.
---

## Live Interactive Preview

Test SQLite-to-PostgreSQL and Supabase DDL conversion right in your browser before running `npx sqlite2pg`.

<DdlPlayground />
