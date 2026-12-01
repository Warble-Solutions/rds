import React from 'react';
import type { Metadata } from 'next';
import { GalleryClient } from './GalleryClient';

export const metadata: Metadata = {
  title: 'Gallery | Restoration Diversion Services',
  description:
    'Photos from RDS task force meetings, graduation ceremonies, community events, and survivor empowerment activities in Compton, CA.',
};

export default function GalleryPage() {
  return <GalleryClient />;
}
