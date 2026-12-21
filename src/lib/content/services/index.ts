import type { PageContent } from '@/lib/content/types';
import { waterVochtContent } from '@/lib/content/services/water-vocht';
import { dakContent } from '@/lib/content/services/dak';
import { gevelContent } from '@/lib/content/services/gevel';
import { leidingenContent } from '@/lib/content/services/leidingen';
import { speciaalContent } from '@/lib/content/services/speciaal';

export const serviceContent: Record<string, PageContent> = {
  ...waterVochtContent,
  ...dakContent,
  ...gevelContent,
  ...leidingenContent,
  ...speciaalContent,
};
