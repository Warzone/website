<script lang="ts">
  import type { PageData } from './$types';
  import { onMount } from 'svelte';
  import Metadata from '#lib/components/Metadata.svelte';
  import MapCard from '#lib/components/MapCard.svelte';

  interface MapEntry {
    _id: string;
    name: string;
    imageUrl: string;
  }

  let { data }: { data: PageData } = $props();

  const BATCH_SIZE = 15;
  const mapData = $derived((data.maps ?? []) as MapEntry[]);
  const error = $derived(data.error);

  let visibleMaps = $state<MapEntry[]>(mapData.slice(0, BATCH_SIZE));

  // Reset rendering if navigation replaces load data.
  $effect(() => {
    visibleMaps = mapData.slice(0, BATCH_SIZE);
  });

  function progressivelyRender(maps: MapEntry[]) {
    let index = visibleMaps.length;

    function addBatch() {
      visibleMaps = [...visibleMaps, ...maps.slice(index, index + BATCH_SIZE)];
      index += BATCH_SIZE;

      if (index < maps.length) {
        requestAnimationFrame(addBatch);
      }
    }

    requestAnimationFrame(addBatch);
  }

  onMount(() => {
    if (mapData.length > visibleMaps.length) {
      progressivelyRender(mapData);
    }
  });
</script>

<Metadata title="Maps" description="View the expansive collection of maps currently available on Warzone." />

<div class="mx-auto max-w-5xl">
  <hgroup>
    <h1 class="text-3xl font-extrabold mb-3">Maps</h1>
    <p class="text-base-content/90">View the expansive collection of maps currently available on Warzone.</p>
  </hgroup>
  <div class="divider"></div>
  {#if error}
    <p class="text-center text-error">{error}</p>
  {:else}
    <div class="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
      {#each visibleMaps as mapEntry}
        <MapCard map={mapEntry} />
      {/each}
    </div>
  {/if}
</div>
