export interface WikiPageMeta {
  title: string;
  category?: string;
  order?: number;
  slug: string;
  filePath: string;
}

export function getAllWikiPages(): WikiPageMeta[] {
  // import only the frontmatter metadata from all .md files
  const modules = import.meta.glob('/src/content/wiki/**/*.md', { eager: true });
  const pages: WikiPageMeta[] = [];

  for (const [path, module] of Object.entries(modules)) {
    const mod = module as { metadata?: Record<string, any> };

    // url normalization
    const slug = path
      .replace('/src/content/wiki/', '')
      .replace(/\.md$/, '')
      .replace(/^index$/, ''); // Root index.md becomes ''

    pages.push({
      title: mod.metadata?.title || slug || 'Wiki Home',
      category: mod.metadata?.category || 'General',
      order: mod.metadata?.order ?? 99,
      slug,
      filePath: path
    });
  }

  return pages.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}
