import React from 'react';
import type { Metadata } from 'next';
import { EventsClient } from './EventsClient';

export const metadata: Metadata = {
  title: 'Events & Photo Gallery | Restoration Diversion Services',
  description:
    'Join Restoration Diversion Services for task force meetings, survivor empowerment workshops, graduations, and explore our community event photo gallery in Compton, CA.',
};

export default function EventsPage() {
  return <EventsClient />;
}
