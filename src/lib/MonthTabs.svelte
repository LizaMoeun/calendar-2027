<script lang="ts">
  import { MONTHS } from './months'

  let { current, onselect }: { current: number; onselect: (month: number) => void } = $props()
</script>

<nav aria-label="Months">
  <ul>
    {#each MONTHS as m, i (m.key)}
      <li>
        <button
          type="button"
          class:active={i === current}
          aria-current={i === current ? 'true' : undefined}
          aria-label={m.name}
          onclick={() => onselect(i)}
        >
          {m.short}
        </button>
      </li>
    {/each}
  </ul>
</nav>

<style>
  ul {
    display: flex;
    gap: 4px;
    margin: 0;
    padding: 0 0 0 4px;
    list-style: none;
    overflow-x: auto;
  }
  button {
    min-width: 48px;
    min-height: 44px;
    padding: 0 12px;
    font: inherit;
    font-size: 0.9rem;
    color: var(--ink);
    background: var(--card);
    border: 2px solid var(--border);
    border-bottom: 0;
    border-radius: 12px 12px 0 0;
    cursor: pointer;
  }
  button.active {
    background: var(--pop);
    color: var(--on-pop, var(--ink));
    font-weight: 700;
  }
</style>
