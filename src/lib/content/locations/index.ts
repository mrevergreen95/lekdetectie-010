import type { PageContent } from '@/lib/content/types';
import { locationsContentA } from '@/lib/content/locations/a';
import { locationsContentB } from '@/lib/content/locations/b';

export const locationContent: Record<string, PageContent> = {
  ...locationsContentA,
  ...locationsContentB,
};
