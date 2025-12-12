<script lang="ts">
  import Board from "./lib/Board.svelte";
  import Landing from "./lib/Landing.svelte";
  import Showcase from "./lib/Showcase.svelte";
  import type { BoardItemData, Connection } from "./lib/types";

  let page: "landing" | "showcase" | "board" = "landing";

  let items: BoardItemData[] = [
    {
      id: "1",
      type: "note",
      content: "PROJECT\nANTIGRAVITY",
      x: 300,
      y: 200,
      rotation: -3,
      zIndex: 1,
    },
    {
      id: "2",
      type: "evidence",
      content: "/evidence.png",
      x: 600,
      y: 150,
      rotation: 5,
      zIndex: 2,
    },
    {
      id: "3",
      type: "note",
      content: "The key is in the\nvector space...",
      x: 200,
      y: 500,
      rotation: 8,
      zIndex: 3,
    },
  ];

  let connections: Connection[] = [
    { id: "c1", from: "1", to: "2" },
    { id: "c2", from: "2", to: "3" },
  ];

  let caseName = "CASE FILE #00000";

  function handleNavigate(event: CustomEvent<string>) {
    page = event.detail as "landing" | "showcase" | "board";
  }
</script>

{#if page === "landing"}
  <Landing on:navigate={handleNavigate} />
{:else if page === "showcase"}
  <Showcase on:navigate={handleNavigate} />
{:else}
  <main>
    <Board bind:items bind:connections />

    <div class="toolbar">
      <div class="top-row">
        <button class="back-btn" on:click={() => (page = "landing")}
          >&larr; BACK TO BASE</button
        >
        <input class="title-input" bind:value={caseName} />
      </div>
    </div>
  </main>
{/if}

<style>
  main {
    width: 100vw;
    height: 100vh;
    overflow: hidden;
  }

  .toolbar {
    position: fixed;
    top: 20px;
    left: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    z-index: 3000;
  }

  .top-row {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .back-btn {
    background: #000;
    border: 2px solid #333;
    padding: 10px 15px;
    color: #888;
    cursor: pointer;
    font-size: 1.2rem;
    font-family: inherit;
    text-transform: uppercase;
    transition: all 0.2s;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
    height: 52px;
    display: flex;
    align-items: center;
  }

  .back-btn:hover {
    color: #d13b3b;
    border-color: #d13b3b;
  }

  .title-input {
    background: #000;
    color: #d13b3b;
    padding: 10px 15px;
    font-size: 1.2rem;
    font-family: inherit;
    font-weight: bold;
    letter-spacing: 2px;
    border: 2px solid #333;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.5);
    transform: rotate(-1deg);
    outline: none;
    width: 300px;
  }

  .title-input:focus {
    border-color: #d13b3b;
  }
</style>
