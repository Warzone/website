<script lang="ts">
  import type { PageData } from './$types';
  import type { PageProps } from './$types';
  import Metadata from '#lib/components/Metadata.svelte';

  interface LeaderboardEntry {
    id: string;
    name: string;
    score: number;
  }

  let { data }: PageProps = $props();

  const leaderboardData = $derived(
    (data.leaderboard ?? []) as LeaderboardEntry[]
  );
  const error = $derived(data.error);
</script>

<Metadata title="Leaderboard" description="The highest ranked players on Warzone." />

<div class="mx-auto max-w-5xl w-full [&_hr]:my-3">
  <hgroup>
    <h1 class="text-3xl font-extrabold mb-3">Leaderboard</h1>
    <p class="text-base-content/90">The highest ranked players on Warzone.</p>
  </hgroup>
  <div class="divider"></div>
  {#if error}
    <p class="text-center text-error">{error}</p>
  {:else}
    <!-- <div role="tablist" class="tabs tabs-border">
      <a role="tab" class="tab">Kills</a>
      <a role="tab" class="tab">Deaths</a>
      <a role="tab" class="tab">Wins</a>
      <a role="tab" class="tab">Losses</a>
      <a role="tab" class="tab tab-active">XP</a>
    </div> -->
    <div class="overflow-x-auto">
      <table class="table table-md w-full">
        <thead>
          <tr>
            <th>Username</th>
            <th>Position</th>
            <th>XP</th>
          </tr>
        </thead>
        <tbody>
          {#each leaderboardData as entry, index}
            <tr class="hover:bg-base-300">
              <td>
                <a class="flex items-center gap-2" href="/p/{entry.name}">
                  <img class="size-8 rounded flex-shrink-0 shadow" src="https://minotar.net/helm/{entry.id}.svg" alt="" loading="lazy"/>
                  <span class="no-underline hover:underline">{entry.name}</span>
                </a>
              </td>
              <th>#{index + 1}</th>
              <td>{entry.score}</td>
            </tr>
          {/each}
        </tbody>
      </table>
    </div>
  {/if}
</div>
