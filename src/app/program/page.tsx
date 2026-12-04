import React from 'react';
import type { Metadata } from 'next';
import { ProgramClient } from './ProgramClient';

export const metadata: Metadata = {
  title: 'Our Programs | Restoration Diversion Services',
  description:
    'Explore the seven interconnected support programs at Restoration Diversion Services, from drop-in crisis refuge and the RDS Workshop to housing and employment pathways.',
};

export default function ProgramPage() {
  return <ProgramClient />;
}
