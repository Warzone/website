<script lang="ts">
    import { page } from '$app/state';
    import type { PageProps } from './$types';
    import Metadata from '#lib/components/Metadata.svelte';

    let { data }: PageProps = $props();

    const Content = $derived(data.component);

    // Normalize current path to match slug format
    const currentSlug = $derived(
      page.url.pathname.replace(/^\/wiki\/?/, '').replace(/\/$/, '')
    );

    // Find current page index in the sorted sidebar list
    const currentIndex = $derived(
      data.pages.findIndex((p: { slug: string }) => p.slug === currentSlug)
    );

    const prevPage = $derived(currentIndex > 0 ? data.pages[currentIndex - 1] : null);
    const nextPage = $derived(
      currentIndex !== -1 && currentIndex < data.pages.length - 1
        ? data.pages[currentIndex + 1]
        : null
    );
</script>

<Metadata title={data.meta.title} description={data.meta.description} />

<article class="prose prose-headings:mt-6 prose-headings:mb-2 prose-p:my-2 prose-ul:my-2 max-w-none [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
  <h1>{data.meta.title}</h1>
  <small>Last updated: <time datetime="{data.meta.updated}">{new Date(data.meta.updated).toLocaleDateString('en-US', {dateStyle: 'long', timeZone: 'UTC'})}</time></small>
  <!-- Compiled Markdown and components -->
  <Content />
</article>

{#if prevPage || nextPage}
<div class="print:hidden">
  <div class="mt-6 divider"></div>
  <nav aria-label="Wiki pagination" class="grid grid-cols-1 sm:grid-cols-2 gap-4">
    {#if prevPage}
      <a href={prevPage.slug ? `/wiki/${prevPage.slug}` : '/wiki'} class="btn btn-soft h-auto py-3 px-4 flex flex-col items-start text-left gap-1">
        <span class="text-xs opacity-80">&larr; Previous</span>
        <span class="text-sm font-bold">{prevPage.title}</span>
      </a>
    {:else}
      <div></div>
    {/if}

    {#if nextPage}
      <a href={nextPage.slug ? `/wiki/${nextPage.slug}` : '/wiki'} class="btn btn-soft h-auto py-3 px-4 flex flex-col items-end text-right gap-1 sm:col-start-2">
        <span class="text-xs opacity-80">Next &rarr;</span>
        <span class="text-sm font-bold">{nextPage.title}</span>
      </a>
    {/if}
  </nav>
</div>
{/if}