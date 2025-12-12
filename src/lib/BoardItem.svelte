<script lang="ts">
    import { createEventDispatcher } from "svelte";
    import type { BoardItemData } from "./types";

    export let item: BoardItemData;
    export let selected: boolean = false;

    const dispatch = createEventDispatcher();

    let isDragging = false;
    let dragOffset = { x: 0, y: 0 };

    function handleMouseDown(e: MouseEvent) {
        if (e.button !== 0) return;
        e.stopPropagation();
        isDragging = true;
        dragOffset = {
            x: e.clientX - item.x,
            y: e.clientY - item.y,
        };
        dispatch("select", item.id);
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
    }

    function handleMouseMove(e: MouseEvent) {
        if (!isDragging) return;
        const newX = e.clientX - dragOffset.x;
        const newY = e.clientY - dragOffset.y;
        dispatch("update", { id: item.id, x: newX, y: newY });
    }

    function handleMouseUp() {
        isDragging = false;
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);
    }

    function startConnection(e: MouseEvent) {
        e.stopPropagation();
        dispatch("connectStart", item.id);
    }

    function handleRotateStart(e: MouseEvent) {
        e.stopPropagation();
        e.preventDefault();

        const rect = (e.target as HTMLElement)
            .closest(".item")!
            .getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const startAngle = Math.atan2(e.clientY - centerY, e.clientX - centerX);
        const initialRotation = item.rotation || 0;

        function onMove(e2: MouseEvent) {
            const angle = Math.atan2(
                e2.clientY - centerY,
                e2.clientX - centerX,
            );
            const deg = (angle - startAngle) * (180 / Math.PI);
            dispatch("update", {
                id: item.id,
                rotation: initialRotation + deg,
            });
        }

        function onUp() {
            window.removeEventListener("mousemove", onMove);
            window.removeEventListener("mouseup", onUp);
        }

        window.addEventListener("mousemove", onMove);
        window.addEventListener("mouseup", onUp);
    }
</script>

<!-- svelte-ignore a11y-no-static-element-interactions -->
<div
    class="item {item.type}"
    class:selected
    style="
    transform: translate({item.x}px, {item.y}px) rotate({item.rotation}deg);
    z-index: {item.zIndex};
  "
    on:mousedown={handleMouseDown}
>
    <div class="pin"></div>

    <div class="content">
        {#if item.type === "note"}
            <p>{item.content}</p>
        {:else if item.type === "photo" || item.type === "evidence"}
            <div class="photo-frame">
                <img src={item.content} alt="evidence" draggable="false" />
            </div>
        {/if}
    </div>

    {#if selected}
        <button
            class="connect-btn"
            on:mousedown={startConnection}
            title="Drag to connect"
        >
            +
        </button>
        <div
            class="rotate-handle"
            on:mousedown={handleRotateStart}
            title="Drag to rotate"
        >
            ↻
        </div>
    {/if}
</div>

<style>
    .item {
        position: absolute;
        top: 0;
        left: 0;
        cursor: grab;
        transition:
            box-shadow 0.2s,
            transform 0.1s linear;
    }

    .item:active {
        cursor: grabbing;
    }

    .item.note {
        width: 200px;
        min-height: 150px;
        background-color: #fceea7;
        background: linear-gradient(135deg, #fceea7 0%, #f6e68a 100%);
        box-shadow: 2px 5px 15px rgba(0, 0, 0, 0.4);
        padding: 20px;
        font-size: 1.1rem;
        color: #333;
        font-family: var(--font-marker, sans-serif);
    }

    .item.note p {
        pointer-events: none;
        white-space: pre-wrap;
    }

    .item.photo,
    .item.evidence {
        background-color: #fff;
        padding: 10px 10px 30px 10px;
        box-shadow: 2px 5px 15px rgba(0, 0, 0, 0.5);
        width: 220px;
        transform-origin: center top;
    }

    .photo-frame img {
        width: 100%;
        height: auto;
        display: block;
        filter: sepia(0.3) contrast(1.1);
        pointer-events: none;
    }

    .pin {
        position: absolute;
        top: -8px;
        left: 50%;
        transform: translateX(-50%);
        width: 16px;
        height: 16px;
        background: radial-gradient(circle at 30% 30%, #ff4d4d, #990000);
        border-radius: 50%;
        box-shadow: 1px 2px 4px rgba(0, 0, 0, 0.6);
        z-index: 10;
        pointer-events: none;
    }

    .pin::after {
        content: "";
        position: absolute;
        top: 4px;
        left: 4px;
        width: 4px;
        height: 4px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
    }

    .selected {
        z-index: 1000 !important;
        filter: brightness(1.05);
    }

    .connect-btn {
        position: absolute;
        bottom: -15px;
        right: -15px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        background: #d32f2f;
        color: white;
        border: 2px solid white;
        font-size: 20px;
        line-height: 1;
        cursor: pointer;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.3);
        z-index: 20;
        padding: 0;
    }

    .connect-btn:hover {
        transform: scale(1.1);
    }

    .rotate-handle {
        position: absolute;
        top: -25px;
        right: -25px;
        width: 24px;
        height: 24px;
        background: #fff;
        border: 1px solid #333;
        border-radius: 50%;
        cursor: grab;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 16px;
        box-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
        z-index: 21;
        color: #333;
        user-select: none;
    }

    .rotate-handle:active {
        cursor: grabbing;
        background: #eee;
    }
</style>
