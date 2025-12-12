<script lang="ts">
    import { onMount } from "svelte";
    import BoardItem from "./BoardItem.svelte";
    import type { BoardItemData, Connection } from "./types";

    export let items: BoardItemData[] = [];
    export let connections: Connection[] = [];

    let pan = { x: 0, y: 0 };
    let isPanning = false;
    let lastMouse = { x: 0, y: 0 };

    let connectingFromId: string | null = null;
    let cursorPosition = { x: 0, y: 0 };

    let selectedId: string | null = null;

    function handlePanStart(e: MouseEvent) {
        if (e.button !== 0 && e.button !== 1) return;
        if ((e.target as HTMLElement).closest(".item")) return;

        closeContextMenu();

        isPanning = true;
        lastMouse = { x: e.clientX, y: e.clientY };
        window.addEventListener("mousemove", handlePanMove);
        window.addEventListener("mouseup", handlePanEnd);
    }

    function handlePanMove(e: MouseEvent) {
        if (!isPanning) return;
        const dx = e.clientX - lastMouse.x;
        const dy = e.clientY - lastMouse.y;
        pan.x += dx;
        pan.y += dy;
        lastMouse = { x: e.clientX, y: e.clientY };
    }

    function handlePanEnd() {
        isPanning = false;
        window.removeEventListener("mousemove", handlePanMove);
        window.removeEventListener("mouseup", handlePanEnd);
    }

    function updateItem(e: CustomEvent) {
        const { id, ...changes } = e.detail;
        const idx = items.findIndex((i) => i.id === id);
        if (idx !== -1) {
            items[idx] = { ...items[idx], ...changes };
            items = [...items];
        }
    }

    function selectItem(e: CustomEvent) {
        selectedId = e.detail;
        const idx = items.findIndex((i) => i.id === selectedId);
        if (idx !== -1) {
            const item = items[idx];
            const maxZ = Math.max(...items.map((i) => i.zIndex || 0), 0);
            item.zIndex = maxZ + 1;
            items = [...items];
        }
    }

    function startConnection(e: CustomEvent) {
        connectingFromId = e.detail;
        window.addEventListener("mousemove", updateConnectionDrag);
        window.addEventListener("mouseup", endConnectionDrag);
    }

    function updateConnectionDrag(e: MouseEvent) {
        cursorPosition = {
            x: e.clientX - pan.x,
            y: e.clientY - pan.y,
        };
    }

    function endConnectionDrag(e: MouseEvent) {
        const target = (e.target as HTMLElement).closest(".item");
        connectingFromId = null;
        window.removeEventListener("mousemove", updateConnectionDrag);
        window.removeEventListener("mouseup", endConnectionDrag);
    }

    function tryConnect(itemTargetId: string) {
        if (connectingFromId && connectingFromId !== itemTargetId) {
            const exists = connections.find(
                (c) =>
                    (c.from === connectingFromId && c.to === itemTargetId) ||
                    (c.from === itemTargetId && c.to === connectingFromId),
            );

            if (!exists) {
                connections = [
                    ...connections,
                    {
                        id: crypto.randomUUID(),
                        from: connectingFromId,
                        to: itemTargetId,
                    },
                ];
            }
        }
    }

    $: renderedConnections = connections
        .map((c) => {
            const fromItem = items.find((i) => i.id === c.from);
            const toItem = items.find((i) => i.id === c.to);

            if (!fromItem || !toItem) return null;

            const fromOffset = fromItem.type === "note" ? 100 : 110;
            const toOffset = toItem.type === "note" ? 100 : 110;

            return {
                id: c.id,
                x1: fromItem.x + fromOffset,
                y1: fromItem.y + 10,
                x2: toItem.x + toOffset,
                y2: toItem.y + 10,
            };
        })
        .filter((c): c is NonNullable<typeof c> => c !== null);

    $: draggingLine = connectingFromId
        ? (() => {
              const item = items.find((i) => i.id === connectingFromId);
              if (!item) return null;
              const offset = item.type === "note" ? 100 : 110;
              return {
                  x1: item.x + offset,
                  y1: item.y + 10,
                  x2: cursorPosition.x,
                  y2: cursorPosition.y,
              };
          })()
        : null;

    let contextMenu = { visible: false, x: 0, y: 0, boardX: 0, boardY: 0 };

    function handleContextMenu(e: MouseEvent) {
        contextMenu = {
            visible: true,
            x: e.clientX,
            y: e.clientY,
            boardX: e.clientX - pan.x,
            boardY: e.clientY - pan.y,
        };
    }

    function closeContextMenu() {
        contextMenu.visible = false;
    }

    function addNote() {
        const text = prompt("Note content:", "New Lead...");
        if (text === null) return;

        items = [
            ...items,
            {
                id: crypto.randomUUID(),
                type: "note",
                content: text,
                x: contextMenu.boardX - 100,
                y: contextMenu.boardY - 75,
                rotation: (Math.random() - 0.5) * 10,
                zIndex: items.length + 10,
            },
        ];
        closeContextMenu();
    }

    function addPhoto() {
        const url = prompt("Image URL:", "/evidence.png");
        if (!url) return;

        items = [
            ...items,
            {
                id: crypto.randomUUID(),
                type: "photo",
                content: url,
                x: contextMenu.boardX - 110,
                y: contextMenu.boardY - 100,
                rotation: (Math.random() - 0.5) * 10,
                zIndex: items.length + 10,
            },
        ];
        closeContextMenu();
    }

    let fileInput: HTMLInputElement;

    function uploadPhotoClick() {
        closeContextMenu();
        fileInput.click();
    }

    function handleFileUpload(event: Event) {
        const target = event.target as HTMLInputElement;
        if (target.files && target.files[0]) {
            const file = target.files[0];
            const url = URL.createObjectURL(file);

            items = [
                ...items,
                {
                    id: crypto.randomUUID(),
                    type: "photo",
                    content: url,
                    x: contextMenu.boardX - 110,
                    y: contextMenu.boardY - 100,
                    rotation: (Math.random() - 0.5) * 10,
                    zIndex: items.length + 10,
                },
            ];

            target.value = "";
        }
    }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div
    class="viewport"
    on:mousedown={handlePanStart}
    on:contextmenu|preventDefault={handleContextMenu}
    role="application"
    tabindex="0"
>
    <!-- Hidden File Input -->
    <input
        type="file"
        accept="image/*"
        bind:this={fileInput}
        on:change={handleFileUpload}
        style="display: none;"
    />

    {#if contextMenu.visible}
        <div
            class="context-menu"
            style="top: {contextMenu.y}px; left: {contextMenu.x}px"
            on:mousedown|stopPropagation
            role="menu"
            tabindex="0"
        >
            <button on:click={addNote}>Add Note</button>
            <button on:click={addPhoto}>Add Photo URL</button>
            <button on:click={uploadPhotoClick}>Upload Photo</button>
        </div>
    {/if}
    <div class="board" style="transform: translate({pan.x}px, {pan.y}px)">
        <!-- Lines Layer -->
        <svg class="lines-layer">
            <!-- Shadows for lines -->
            {#each renderedConnections as conn (conn.id)}
                <line
                    x1={conn.x1}
                    y1={conn.y1 + 2}
                    x2={conn.x2}
                    y2={conn.y2 + 2}
                    stroke="rgba(0,0,0,0.3)"
                    stroke-width="3"
                />
            {/each}

            <!-- Actual strings -->
            {#each renderedConnections as conn (conn.id)}
                <line
                    x1={conn.x1}
                    y1={conn.y1}
                    x2={conn.x2}
                    y2={conn.y2}
                    stroke="#d13b3b"
                    stroke-width="2"
                />
            {/each}

            <!-- Dragging Line -->
            {#if draggingLine}
                <line
                    x1={draggingLine.x1}
                    y1={draggingLine.y1}
                    x2={draggingLine.x2}
                    y2={draggingLine.y2}
                    stroke="#d13b3b"
                    stroke-width="2"
                    stroke-dasharray="5,5"
                />
            {/if}
        </svg>

        <!-- Items -->
        {#each items as item (item.id)}
            <div class="item-wrapper" on:mouseup={() => tryConnect(item.id)}>
                <BoardItem
                    {item}
                    selected={selectedId === item.id}
                    on:update={updateItem}
                    on:select={selectItem}
                    on:connectStart={startConnection}
                />
            </div>
        {/each}
    </div>

    <div class="controls">
        <p>
            Drag background to Pan • Drag items to Move • Select & click [+] to
            Connect
        </p>
    </div>
</div>

<style>
    .viewport {
        width: 100%;
        height: 100%;
        overflow: hidden;
        position: relative;
        background-image: url("/cork.png");
        background-repeat: repeat;
        background-size: 500px 500px;
        box-shadow: inset 0 0 100px rgba(0, 0, 0, 0.7);
    }

    .board {
        position: absolute;
        top: 0;
        left: 0;
        width: 0;
        height: 0;
    }

    .lines-layer {
        position: absolute;
        top: -5000px;
        left: -5000px;
        width: 10000px;
        height: 10000px;
        overflow: visible;
        pointer-events: none;
        z-index: 0;
    }

    .lines-layer {
        top: 0;
        left: 0;
        width: 1px;
        height: 1px;
        overflow: visible;
    }

    .item-wrapper {
        position: absolute;
        top: 0;
        left: 0;
    }

    .controls {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(0, 0, 0, 0.6);
        color: #fff;
        padding: 10px 20px;
        border-radius: 20px;
        pointer-events: none;
        font-size: 0.9rem;
        white-space: nowrap;
        z-index: 2000;
    }

    .context-menu {
        position: fixed;
        background: #fff;
        border: 1px solid #ccc;
        box-shadow: 2px 2px 10px rgba(0, 0, 0, 0.3);
        z-index: 5000;
        display: flex;
        flex-direction: column;
        padding: 5px;
        border-radius: 4px;
        min-width: 120px;
    }

    .context-menu button {
        background: none;
        border: none;
        text-align: left;
        padding: 8px 12px;
        cursor: pointer;
        font-size: 14px;
        color: #333;
    }

    .context-menu button:hover {
        background-color: #f0f0f0;
    }
</style>
