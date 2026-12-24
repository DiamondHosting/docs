import { docs } from '../../.source/server';
import { type InferPageType, loader } from 'fumadocs-core/source';
import { lucideIconsPlugin } from 'fumadocs-core/source/lucide-icons';

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
  plugins: [lucideIconsPlugin()],
});

export function getPageImage(page: InferPageType<typeof source>) {
  const segments = [...page.slugs, 'image.png'];

  return {
    segments,
    url: `/og/docs/${segments.join('/')}`,
  };
}

export function getPageMarkdownUrl(page: InferPageType<typeof source>) {
  const filePath = (page as { file?: { path?: string } }).file?.path || '';
  return {
    url: filePath ? `https://raw.githubusercontent.com/DiamondHosting/docs/main/content/docs/${filePath}` : '#',
  };
}

export async function getLLMText(page: InferPageType<typeof source>) {
  const processed = (page.data as { _markdown?: string })._markdown || '';

  return `# ${page.data.title} (${page.url})

${processed}`;
}
