import { defineConfig } from 'astro/config';
import { fileURLToPath } from 'node:url';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import { siteConfig } from './src/config/site.mjs';

function addLazyLoading() {
  const visit = (node) => {
    if (node.type === 'element' && node.tagName === 'img') {
      node.properties = {
        ...node.properties,
        loading: 'lazy',
        className: [...(node.properties.className ?? []), 'blog-inline-img'],
      };
    }
    (node.children ?? []).forEach(visit);
  };
  return (tree) => visit(tree);
}

export default defineConfig({
  site: siteConfig.domain,
  output: 'static',
  integrations: [
    react(),
    tailwind({
      applyBaseStyles: false,
    }),
  ],
  markdown: {
    rehypePlugins: [addLazyLoading],
  },
  vite: {
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  },
});
