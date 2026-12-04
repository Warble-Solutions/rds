import React from 'react';
import type { Metadata } from 'next';
import { NewsClient } from './NewsClient';

export const metadata: Metadata = {
  title: 'Newsletter & Press | Restoration Diversion Services',
  description:
    'Read official Restoration Diversion Services newsletters, City Pride Magazine press features, task force coverage, and community updates in Compton, CA.',
};

export default function NewsPage() {
  return <NewsClient />;
}
