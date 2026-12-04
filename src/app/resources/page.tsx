import React from 'react';
import type { Metadata } from 'next';
import { ResourcesClient } from './ResourcesClient';

export const metadata: Metadata = {
  title: 'Resources | Restoration Diversion Services',
  description:
    'Explore RDS resources: meet our staff and Board of Directors, read official newsletters and press coverage, and connect with community support.',
};

export default function ResourcesPage() {
  return <ResourcesClient />;
}
