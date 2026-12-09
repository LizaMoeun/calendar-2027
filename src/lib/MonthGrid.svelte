<script lang="ts">
  import { buildMonthGrid, isToday } from './calendar'
  import { dateKey, dayStatus, type Task } from './tasks'

  let {
    year,
    month,
    monthName,
    today,
    tasks,
    selectedDay,
    onpick,
  }: {
    year: number
    month: number
    monthName: string
    today: Date
    tasks: Task[]
    selectedDay: number | null
    onpick: (day: number, el: HTMLElement) => void
  } = $props()

  const weeks = $derived(buildMonthGrid(year, month))
  const weekdays = [
    ['Sun', 'Sunday'],
    ['Mon', 'Monday'],
    ['Tue', 'Tuesday'],
    ['Wed', 'Wednesday'],
    ['Thu', 'Thursday'],
    ['Fri', 'Friday'],
    ['Sat', 'Saturday'],
  ]

  function status(day: number) {
    return dayStatus(tasks, dateKey(year, month, day))
  }

  function label(day: number): string {
    const { total, done } = status(day)
    if (total === 0) return `${monthName} ${day}`
    return `${monthName} ${day}, ${total} ${total === 1 ? 'task' : 'tasks'}, ${done} done`
  }
</script>

<table>
  <caption class="sr-only">{monthName} {year}</caption>
  <thead>
    <tr>
      {#each weekdays as [short, full]}
        <th scope="col"><abbr title={full}>{short}</abbr></th>
      {/each}
    </tr>
  </thead>
  <tbody>
    {#each weeks as week}
      <tr>
        {#each week as day}
          {#if day === null}
            <td class="empty"></td>
          {:else}
            {@const s = status(day)}
            <td
              class:today={isToday(year, month, day, today)}
              class:selected={selectedDay === day}
              aria-current={isToday(year, month, day, today) ? 'date' : undefined}
            >
              <button
                type="button"
                aria-label={label(day)}
                aria-pressed={selectedDay === day}
                onclick={(e) => onpick(day, e.currentTarget)}
              >
                <span aria-hidden="true">{day}</span>
                <span class="marks" aria-hidden="true">
                  {#if s.total > 0 && s.done === s.total}
                    &#10003;
                  {:else}
                    {#each Array(Math.min(s.total, 3)) as _}<i></i>{/each}
                  {/if}
                </span>
              </button>
            </td>
          {/if}
        {/each}
      </tr>
    {/each}
  </tbody>
</table>

<style>
  table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 3px;
    table-layout: fixed;
  }
  th {
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--ink);
  }
  abbr {
    text-decoration: none;
  }
  td {
    padding: 0;
    background: var(--paper);
    border: 1.5px solid var(--border);
    border-radius: 6px;
  }
  td.empty {
    background: transparent;
    border-color: transparent;
  }
  td.today {
    background: var(--pop);
    color: var(--on-pop, var(--ink));
  }
  td.today button {
    font-weight: 700;
  }
  td.selected {
    outline: 3px solid var(--heading, var(--accent));
    outline-offset: 1px;
  }
  button {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    align-items: flex-start;
    width: 100%;
    height: 3.2rem;
    padding: 4px;
    font: inherit;
    font-size: 0.85rem;
    color: inherit;
    background: transparent;
    border: 0;
    border-radius: 6px;
    cursor: pointer;
    text-align: left;
  }
  td:not(.today) button {
    color: var(--ink);
  }
  .marks {
    display: flex;
    align-items: center;
    gap: 3px;
    min-height: 0.8rem;
    font-size: 0.8rem;
    font-weight: 700;
    line-height: 1;
  }
  i {
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: currentColor;
  }
  .sr-only {
    position: absolute;
    width: 1px;
    height: 1px;
    overflow: hidden;
    clip: rect(0 0 0 0);
    white-space: nowrap;
  }
</style>
