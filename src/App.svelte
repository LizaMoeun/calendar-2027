<script lang="ts">
  import DayPanel from './lib/DayPanel.svelte'
  import MonthGrid from './lib/MonthGrid.svelte'
  import MonthTabs from './lib/MonthTabs.svelte'
  import { MONTHS, YEAR, startMonth } from './lib/months'
  import {
    addTask,
    dateKey,
    loadTasks,
    removeTask,
    renameTask,
    saveTasks,
    tasksOn,
    toggleTask,
    type Task,
  } from './lib/tasks'

  const today = new Date()
  let month = $state(startMonth(today))
  let selectedDay = $state<number | null>(null)
  let tasks = $state<Task[]>(loadTasks())
  let trigger: HTMLElement | null = null

  $effect(() => {
    document.body.dataset.month = MONTHS[month].key
  })

  $effect(() => {
    saveTasks($state.snapshot(tasks))
  })

  const date = $derived(selectedDay === null ? '' : dateKey(YEAR, month, selectedDay))
  const title = $derived(
    selectedDay === null
      ? ''
      : new Date(YEAR, month, selectedDay).toLocaleDateString('en-GB', {
          weekday: 'short',
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        }),
  )

  function pick(day: number, el: HTMLElement) {
    selectedDay = day
    trigger = el
  }

  function close() {
    selectedDay = null
    trigger?.focus()
  }
</script>

<main class:open={selectedDay !== null}>
  <MonthTabs
    current={month}
    onselect={(m) => {
      month = m
      selectedDay = null
    }}
  />
  <div class="layout">
    <section class="page">
      <h1>{MONTHS[month].name} <small>{YEAR}</small></h1>
      <MonthGrid
        year={YEAR}
        {month}
        monthName={MONTHS[month].name}
        {today}
        {tasks}
        {selectedDay}
        onpick={pick}
      />
    </section>

    {#if selectedDay !== null}
      <DayPanel
        {title}
        tasks={tasksOn(tasks, date)}
        onadd={(text) => (tasks = addTask(tasks, date, text))}
        ontoggle={(id) => (tasks = toggleTask(tasks, id))}
        onrename={(id, text) => (tasks = renameTask(tasks, id, text))}
        onremove={(id) => (tasks = removeTask(tasks, id))}
        onclose={close}
      />
    {/if}
  </div>
</main>

<style>
  main {
    max-width: 44rem;
    margin: 0 auto;
    padding: 1rem 0.75rem 2rem;
  }
  main.open {
    padding-bottom: 62vh; /* room for the slide-up sheet on a phone */
  }
  .page {
    padding: 1rem;
    background: var(--paper);
    border: var(--border-w) solid var(--border);
    border-radius: var(--radius);
  }
  h1 {
    margin: 0 0 0.75rem;
    font-size: 2.5rem;
    font-weight: 400;
    text-align: center;
  }
  small {
    font-size: 1.1rem;
  }

  @media (min-width: 820px) {
    main.open {
      max-width: 70rem;
      padding-bottom: 2rem;
    }
    main.open .layout {
      display: grid;
      grid-template-columns: 1fr 22rem;
      gap: 1rem;
      align-items: start;
    }
  }
</style>
