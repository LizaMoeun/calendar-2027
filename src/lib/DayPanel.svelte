<script lang="ts">
  import { MAX_TEXT, type Task } from './tasks'

  let {
    title,
    tasks,
    onadd,
    ontoggle,
    onrename,
    onremove,
    onclose,
  }: {
    title: string
    tasks: Task[]
    onadd: (text: string) => void
    ontoggle: (id: string) => void
    onrename: (id: string, text: string) => void
    onremove: (id: string) => void
    onclose: () => void
  } = $props()

  let draft = $state('')
  let editingId = $state<string | null>(null)
  let editText = $state('')
  let heading: HTMLHeadingElement

  // Move focus to the panel title when it opens or a new day is picked.
  $effect(() => {
    title
    heading?.focus()
  })

  function focusOnMount(node: HTMLInputElement) {
    node.focus()
    node.select()
  }

  function submitAdd(e: SubmitEvent) {
    e.preventDefault()
    onadd(draft)
    draft = ''
  }

  function startEdit(t: Task) {
    editingId = t.id
    editText = t.text
  }

  function submitEdit(e: SubmitEvent) {
    e.preventDefault()
    if (editingId) onrename(editingId, editText)
    editingId = null
  }

  function onwindowkey(e: KeyboardEvent) {
    if (e.key !== 'Escape') return
    if (editingId) editingId = null
    else onclose()
  }
</script>

<svelte:window onkeydown={onwindowkey} />

<aside aria-labelledby="day-title">
  <div class="top">
    <h2 id="day-title" tabindex="-1" bind:this={heading}>{title}</h2>
    <button type="button" class="icon" aria-label="Close day panel" onclick={onclose}>&times;</button>
  </div>

  {#if tasks.length === 0}
    <p class="empty">No tasks yet. Add the first one below.</p>
  {:else}
    <ul>
      {#each tasks as t (t.id)}
        <li>
          {#if editingId === t.id}
            <form class="row" onsubmit={submitEdit}>
              <input
                aria-label="Edit task text"
                maxlength={MAX_TEXT}
                bind:value={editText}
                use:focusOnMount
              />
              <button type="submit">Save</button>
              <button type="button" onclick={() => (editingId = null)}>Cancel</button>
            </form>
          {:else}
            <label class="check">
              <input type="checkbox" checked={t.done} onchange={() => ontoggle(t.id)} />
              <span class:done={t.done}>{t.text}</span>
            </label>
            {#if t.done}
              <svg class="stamp" viewBox="0 0 24 24" width="24" height="24" aria-hidden="true">
                <path
                  d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"
                  fill="var(--pop)"
                  stroke="var(--border)"
                  stroke-width="1.5"
                  stroke-linejoin="round"
                />
              </svg>
            {/if}
            <button type="button" class="icon" aria-label={`Edit ${t.text}`} onclick={() => startEdit(t)}>
              &#9998;
            </button>
            <button type="button" class="icon" aria-label={`Delete ${t.text}`} onclick={() => onremove(t.id)}>
              &times;
            </button>
          {/if}
        </li>
      {/each}
    </ul>
  {/if}

  <form class="row add" onsubmit={submitAdd}>
    <input aria-label="Add a task" placeholder="Add a task" maxlength={MAX_TEXT} bind:value={draft} />
    <button type="submit" class="primary">Add</button>
  </form>

  <p class="phase2">Reminders: coming in phase 2</p>
</aside>

<style>
  aside {
    padding: 0.75rem 1rem 1.25rem;
    color: var(--ink);
    background: var(--paper);
    border: var(--border-w) solid var(--border);
    border-radius: var(--radius);
  }
  .top {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 0.5rem;
  }
  h2 {
    margin: 0;
    font-family: var(--font-heading);
    font-size: 1.5rem;
    font-weight: 400;
    color: var(--heading, var(--accent));
  }
  ul {
    margin: 0.5rem 0;
    padding: 0;
    list-style: none;
  }
  li {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    padding: 0.25rem 0;
    border-bottom: 1px solid var(--border);
  }
  .check {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 0.6rem;
    min-height: 44px;
    cursor: pointer;
    overflow-wrap: anywhere;
  }
  .check input {
    width: 20px;
    height: 20px;
    flex: none;
    accent-color: var(--accent);
  }
  .done {
    text-decoration: line-through;
  }
  .stamp {
    flex: none;
    animation: stamp 0.25s ease-out;
  }
  @keyframes stamp {
    from {
      transform: scale(1.8) rotate(-20deg);
    }
    to {
      transform: scale(1) rotate(0);
    }
  }
  .empty {
    margin: 0.75rem 0;
  }
  .row {
    display: flex;
    flex: 1;
    gap: 0.4rem;
  }
  .add {
    margin-top: 0.75rem;
  }
  input:not([type='checkbox']) {
    flex: 1;
    min-width: 0;
    min-height: 44px;
    padding: 0 0.6rem;
    font: inherit;
    color: var(--ink);
    background: var(--paper);
    border: 2px solid var(--border);
    border-radius: 10px;
  }
  button {
    min-height: 44px;
    min-width: 44px;
    padding: 0 0.8rem;
    font: inherit;
    color: var(--ink);
    background: var(--card);
    border: 2px solid var(--border);
    border-radius: 10px;
    cursor: pointer;
  }
  button.icon {
    padding: 0;
    background: transparent;
    border-color: transparent;
    font-size: 1.2rem;
  }
  button.primary {
    color: var(--on-pop, var(--ink));
    background: var(--pop);
    font-weight: 700;
  }
  .phase2 {
    margin: 0.75rem 0 0;
    padding: 0.4rem 0.6rem;
    font-size: 0.85rem;
    border: 1px dashed var(--border);
    border-radius: 8px;
  }

  /* Phone: slide-up sheet along the bottom of the screen. */
  @media (max-width: 819px) {
    aside {
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 10;
      max-height: 60vh;
      overflow-y: auto;
      border-radius: var(--radius) var(--radius) 0 0;
      animation: slide 0.25s ease-out;
    }
    @keyframes slide {
      from {
        transform: translateY(100%);
      }
      to {
        transform: translateY(0);
      }
    }
  }
</style>
