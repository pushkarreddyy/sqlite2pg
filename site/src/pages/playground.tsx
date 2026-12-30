import type { ReactNode } from 'react';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import DdlPlayground from '@site/src/components/DdlPlayground';

export default function PlaygroundPage(): ReactNode {
  return (
    <Layout
      title="Interactive DDL Playground"
      description="Convert SQLite DDL to typed PostgreSQL and Supabase migrations right in your browser."
    >
      <main className="container padding-vert--lg">
        <Heading as="h1">Interactive DDL Playground</Heading>
        <p>
          Preview <code>src/type-mapper.ts</code> conversions across <code>--target supabase</code>,{' '}
          <code>--identity</code>, <code>--drop-tables</code>, and deferred foreign key constraints directly in your browser.
        </p>
        <DdlPlayground />
      </main>
    </Layout>
  );
}
