<script lang="ts">
  import { page } from '$app/state';
  import config from '#lib/config.json';

  const DEFAULT_DESCRIPTION =
    'Warzone offers objective-based Minecraft PvP with a huge map pool, dynamic gameplay, and a long-running community.';

  let { title = undefined, description = undefined }: {
    title?: string | null;
    description?: string | null;
  } = $props();

  const pageName = $derived(title?.trim() ?? '');
  const resolvedDescription = $derived(description?.trim() || DEFAULT_DESCRIPTION);
  const isHome = $derived(page.url.pathname === '/');
  const fullTitle = $derived(isHome || !pageName ? config.NAME : `${pageName} - ${config.NAME}`);
  const canonicalUrl = $derived(`${page.url.origin}${page.url.pathname}`);
  const pageImage = $derived(`${page.url.origin}/img/social-icon.png`);
</script>

<svelte:head>
  <title>{fullTitle}</title>
  <meta name="description" content={resolvedDescription} />
  <link rel="canonical" href={canonicalUrl} />

  <meta property="og:title" content={fullTitle} />
  <meta property="og:description" content={resolvedDescription} />
  <meta property="og:site_name" content={config.NAME} />
  <meta property="og:url" content={canonicalUrl} />
  <meta property="og:image" content={pageImage} />
  <meta property="og:type" content="website" />

  <meta name="twitter:card" content="summary" />
  <meta name="twitter:site" content={`@${config.TWITTER}`} />

  <meta name="theme-color" content="#9148D3">
</svelte:head>
