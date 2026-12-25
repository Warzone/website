import { error } from '@sveltejs/kit';

export async function load({ params }) {
  const slug = params.slug || 'index';

  try {
    const modules = import.meta.glob('/src/content/wiki/**/*.md');
    const matchPath = `/src/content/wiki/${slug}.md`;

    if (!modules[matchPath]) {
      error(404);
    }

    const post = (await modules[matchPath]()) as any;

    return {
      component: post.default,
      meta: post.metadata || {},
      githubPath: `src/content/wiki/${slug}.md`
    };
  } catch (e) {
    error(404, 'The specified wiki page does not exist');
  }
}
