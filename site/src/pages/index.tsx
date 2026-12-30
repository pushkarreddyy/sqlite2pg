import type { ReactNode } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import HomepageFeatures from '@site/src/components/HomepageFeatures';
import Heading from '@theme/Heading';
import CodeBlock from '@theme/CodeBlock';

import styles from './index.module.css';

function HomepageHeader() {
  const { siteConfig } = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons} style={{ gap: '0.75rem', flexWrap: 'wrap' }}>
          <Link className="button button--secondary button--lg" to="/docs/quickstart">
            Quickstart Guide
          </Link>
          <Link
            className={clsx(
              'button button--outline button--lg',
              styles.heroOutlineButton
            )}
            to="/playground"
          >
            Try DDL Playground
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home(): ReactNode {
  const { siteConfig } = useDocusaurusContext();
  return (
    <Layout title={siteConfig.title} description={siteConfig.tagline}>
      <HomepageHeader />
      <main>
        <HomepageFeatures />
        <section className="container padding-bottom--xl">
          <div className="row">
            <div className="col col--8 col--offset-2">
              <Heading as="h2">One Command to PostgreSQL or Supabase</Heading>
              <CodeBlock language="bash">
                {`npx sqlite2pg ./app.db -o migration.sql --target supabase\npsql "$DATABASE_URL" < migration.sql`}
              </CodeBlock>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}
