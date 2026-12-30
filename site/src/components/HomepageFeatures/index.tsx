import type { ReactNode } from 'react';
import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

type FeatureItem = {
  title: string;
  description: ReactNode;
  icon: ReactNode;
};

const FeatureList: FeatureItem[] = [
  {
    title: 'Strict Type & Expression Mapping',
    description: (
      <>
        Maps <code>INTEGER PRIMARY KEY</code> to <code>BIGSERIAL</code> or <code>IDENTITY</code>,{' '}
        <code>TINYINT(1)</code> to <code>BOOLEAN</code>, <code>BLOB</code> to <code>BYTEA</code>, and{' '}
        <code>datetime(&apos;now&apos;)</code> to <code>NOW()</code>.
      </>
    ),
    icon: (
      <svg className={styles.featureSvg} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect x="8" y="10" width="20" height="44" rx="4" stroke="currentColor" strokeWidth="3" />
        <rect x="36" y="10" width="20" height="44" rx="4" stroke="var(--ifm-color-primary)" strokeWidth="3" />
        <path d="M26 32h12m0 0-4-4m4 4-4 4" stroke="var(--ifm-color-primary)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Deferred Foreign Keys & Sequence Sync',
    description: (
      <>
        Loads row batches before applying <code>ALTER TABLE</code> foreign keys and automatically synchronizes sequences via{' '}
        <code>pg_get_serial_sequence()</code>.
      </>
    ),
    icon: (
      <svg className={styles.featureSvg} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <circle cx="20" cy="20" r="8" stroke="currentColor" strokeWidth="3" />
        <circle cx="44" cy="44" r="8" stroke="var(--ifm-color-primary)" strokeWidth="3" />
        <path d="M28 20h10a6 6 0 0 1 6 6v10" stroke="var(--ifm-color-primary)" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Native Supabase Target Mode',
    description: (
      <>
        Pass <code>--target supabase</code> to emit <code>uuid-ossp</code>, <code>pgcrypto</code>, and{' '}
        <code>ENABLE ROW LEVEL SECURITY</code> automatically on every table.
      </>
    ),
    icon: (
      <svg className={styles.featureSvg} viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <path d="M32 8 52 16v14c0 13-8.5 22-20 26C20.5 52 12 43 12 30V16L32 8Z" stroke="var(--ifm-color-primary)" strokeWidth="3" />
        <path d="m24 32 6 6 11-12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

function Feature({ title, description, icon }: FeatureItem) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center margin-bottom--md">{icon}</div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures(): ReactNode {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
