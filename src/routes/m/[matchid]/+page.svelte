<script lang="ts">
  import type { PageProps } from './$types';
  import Metadata from '#lib/components/Metadata.svelte';
  import { displayGamemode, getElapsedMatchTime, formatMatchTime } from '#lib/scripts/pgm.js';
  import Clock from 'virtual:icons/heroicons/clock';
  let { data }: PageProps = $props();

  const match = $derived((data.match ?? {}) as any);

  // Map name and gamemode
  const mapName = $derived(match.level.name ?? 'Unknown');
  const gameType = $derived(displayGamemode[match.level.gamemodes[0] as keyof typeof displayGamemode]?.long ?? 'Unknown');

  // Format match date for display
  var dateOptions = {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric'
  };
  const matchDate = $derived(new Date(match.loadedAt).toLocaleDateString('en-US', dateOptions as any) ?? 'Unknown');
  const participants = $derived(Object.values(match.participants)) as any[];
  const pageDescription =
    mapName === 'Unknown'
      ? 'View Warzone match results.'
      : `View Warzone match results for ${mapName}${gameType === 'Unknown' ? '' : `, a ${gameType.toLowerCase()} map`}.`;
</script>

<Metadata title={mapName} description={pageDescription} />

<div class="mx-auto max-w-5xl w-full space-y-4 [&_.card]:bg-base-100">
  <!-- Basic match details -->
  <div class="card w-full shadow">
    <div class="card-body">
      <div class="grid grid-cols-2 gap-4 items-center">
        <!-- Left cell -->
        <div class="space-y-1">
          <h1 class="card-title text-2xl">{mapName}</h1>
          <p class="text">{gameType}</p>
        </div>
        <!-- Right cell -->
        <div class="text-right space-y-1">
          <p class="inline-flex items-center text-2xl font-semibold gap-1">
            <Clock class="size-6 leading-none" />
            {formatMatchTime(getElapsedMatchTime(match))}
          </p>
          <p class="text">{matchDate}</p>
        </div>
      </div>
    </div>
  </div>
  <!-- Participants -->
  <div class="card w-full shadow">
    <div class="card-body">
      <h2 class="card-title">Participants</h2>
      <div class="overflow-x-auto">
        <table class="table w-full">
          <thead>
          <tr>
            <th>Username</th>
            {#if gameType !== 'Free For All'}<th>Team</th>{/if}
            <th>Kills</th>
            <th>Deaths</th>
          </tr>
        </thead>
          <tbody>
            {#each participants as entry}
              <tr class="hover:bg-base-300">
                <td>
                  <a class="flex items-center gap-2" href="/p/{entry.name}">
                    <img class="size-8 rounded flex-shrink-0 shadow" src="https://minotar.net/helm/{entry.id}.svg" alt=""/>
                    <span class="no-underline hover:underline">{entry.name}</span>
                  </a>
                </td>
                {#if gameType !== 'Free For All'}<td>{entry.lastPartyName}</td>{/if}
                <td>{entry.stats.kills}</td>
                <td>{entry.stats.deaths}</td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>
  </div>
</div>
