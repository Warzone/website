<script lang="ts">
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();

  import { page } from '$app/state';
  import Metadata from '#lib/components/Metadata.svelte';
  import { formatDate, formatDateSimplified, formatHours } from '#lib/scripts/date.js';
  import { calculateLevel, formatXPProgress } from '#lib/scripts/pgm.js';
  import Trophy from 'virtual:icons/heroicons/trophy';

  const player = $derived((data.player ?? {}) as any);
  const id = $derived((player._id as string) ?? ''); // UUID for Minotar
  const name = $derived((player.name as string) ?? 'Unknown');
  const firstJoinMs = $derived((player.firstJoinedAt as number) ?? 1419033600000);
  const lastJoinMs = $derived((player.lastJoinedAt as number) ?? 1419033600000);
  const stats = $derived((player.stats ?? {}) as Record<string, any>);
  const exp = $derived((stats.xp ?? 0) as number);
  const playTime = $derived((stats.gamePlaytime ?? 0) as number);
  const kills = $derived((stats.kills ?? 0) as number);
  const deaths = $derived((stats.deaths ?? 0) as number);
  const wins = $derived((stats.wins ?? 0) as number);
  const losses = $derived((stats.losses ?? 0) as number);
  const ties = $derived((stats.ties ?? 0) as number);
  const matches = $derived((stats.matches ?? 0) as number);

  const resolvedRanks = $derived((data.resolvedRanks ?? [])) as {
    name: string;
    priority: number;
    color?: string;
  }[];

  // Metadata
  const pageDescription =
    player === 'Unknown'
      ? 'View a Warzone player profile, including activity, stats, ranks, and achievements.'
      : `View the Warzone profile for ${player}, including activity, stats, ranks, and achievements.`;

  const embedUrl = `${page.url.origin}${page.url.pathname}/embed`;

  // Achievements handling
  type AchievementItem = {
    id: string;
    name?: string;
    description?: string;
    unlocked: boolean;
    completionTime?: number | null;
    firstToUnlock?: boolean;
  };

  // List of all achievements
  const achievements = $derived((data.achievements ?? [])) as AchievementItem[];

</script>

<svelte:head>
  <link rel="discord:component-embed" type="application/json" href={embedUrl} />
</svelte:head>
<Metadata title={name} description={pageDescription} />

<div class="mx-auto max-w-5xl w-full space-y-4 [&_.card]:bg-base-100">
  <!-- User info card -->
  <div class="card w-full shadow">
    <div class="card-body">
      <div class="grid grid-col-1 md:grid-cols-[auto_1fr_auto] gap-x-6 max-sm:gap-y-2 items-center w-full">
        <!-- Left column -->
        <div class="max-sm:grid max-sm:justify-center">
          <img class="size-24 rounded flex-shrink-0 shadow-lg/20" alt="" src={"https://minotar.net/helm/" + id + ".svg"} fetchpriority="high"/>
        </div>
        <!-- Middle column -->
        <div class="flex flex-col space-y-2">
          <h1 class="max-sm:flex max-sm:justify-center card-title text-3xl">{name}</h1>
          <!-- Rank badges -->
          {#if resolvedRanks.length > 0}<!-- Prevent gap below username when there's no ranks -->
          <div class="flex flex-wrap items-center gap-1 max-sm:flex-col max-sm:items-center">
            {#each resolvedRanks as rank}
            <div class="badge badge-lg {rank.color} font-semibold">{rank.name}</div>
            {/each}
          </div>
          {/if}
        </div>
        <!-- Right column -->
        <div class="flex flex-col sm:justify-self-end items-center space-y-1">
          <div class="font-normal text-base-content/60">Level</div>
          <div class="tooltip tooltip-left" data-tip="XP: {formatXPProgress(exp)}">
            <div class="text-4xl font-extrabold">{calculateLevel(exp)}</div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <!-- Details card -->
  <div class="card w-full shadow">
    <div class="card-body">
      <h2 class="card-title">Activity</h2>
      <div class="stats max-sm:stats-vertical w-full">
        <div class="stat">
          <div class="stat-title">First Join</div>
          <div class="tooltip" data-tip="{formatDate(firstJoinMs)}">
            <div class="stat-value">{formatDateSimplified(firstJoinMs)}</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title">Last Seen</div>
          <div class="tooltip" data-tip="{formatDate(lastJoinMs)}">
            <div class="stat-value">{formatDateSimplified(lastJoinMs)}</div>
          </div>
        </div>
        <div class="stat">
          <div class="stat-title">Hours Played</div>
          <div class="stat-value">{formatHours(playTime)}</div>
        </div>
        <div class="stat">
          <div class="stat-title">Matches</div>
          <div class="stat-value">{matches}</div>
        </div>
      </div>
    </div>
  </div>
  <!-- Quick Stats card -->
  <div class="card w-full shadow">
    <div class="card-body">
      <h2 class="card-title">Stats at a Glance</h2>
      <div class="stats max-sm:stats-vertical w-full">
        <div class="stat">
          <div class="stat-title">Kills</div>
          <div class="stat-value">{kills}</div>
        </div>
        <div class="stat">
          <div class="stat-title">Deaths</div>
          <div class="stat-value">{deaths}</div>
        </div>
        <div class="stat">
          <div class="stat-title">Wins</div>
          <div class="stat-value">{wins}</div>
        </div>
        <div class="stat">
          <div class="stat-title">Ties</div>
          <div class="stat-value">{ties}</div>
        </div>
        <div class="stat">
          <div class="stat-title">Losses</div>
          <div class="stat-value">{losses}</div>
        </div>
      </div>
    </div>
  </div>
  <!-- Achievements card -->
  <div class="card w-full shadow">
    <div class="card-body">
      <h2 class="card-title">Achievements</h2>
      <table class="table">
        <tbody>
          {#if achievements.length === 0}
            <tr>
              <td colspan="3" class="text-center text-error">No achievements available.</td>
            </tr>
          {:else}
            {#each achievements as ach}
              <tr class="{ach.unlocked ? '' : 'opacity-70 cursor-not-allowed'}">
                <td class="w-14 p-0 align-middle">
                  <div class="flex items-center justify-center h-full px-2">
                    <Trophy class="size-10 p-1 rounded {ach.unlocked ? 'bg-warning text-warning-content' : 'bg-base-300'}"/>
                  </div>
                </td>
                <td>
                  <div class="font-bold">{ach.name}</div>
                  <div class="text-base-content/80">{ach.description ?? 'No description available.'}</div>
                </td>
                <td class="text-right">
                  <div class="flex justify-end gap-3 max-sm:flex-col max-sm:items-end items-center">
                    {#if ach.firstToUnlock}
                      <div class="badge badge-soft max-sm:badge-sm whitespace-nowrap">First Unlock</div>
                    {/if}
                    <div class="text-right min-w-0">
                      <div class="font-semibold">{ach.unlocked ? 'Unlocked' : 'Locked'}</div>
                      {#if ach.unlocked && ach.completionTime}
                        <div class="tooltip tooltip-left truncate" data-tip="{formatDate(ach.completionTime)}">
                          {formatDateSimplified(ach.completionTime)}
                        </div>
                      {:else}
                        <div>{ach.unlocked ? 'Unknown' : ''}</div>
                      {/if}
                    </div>
                  </div>
                </td>
              </tr>
            {/each}
          {/if}
        </tbody>
      </table>
    </div>
  </div>
</div>
