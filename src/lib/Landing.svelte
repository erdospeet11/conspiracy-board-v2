<script>
    import { createEventDispatcher } from "svelte";

    const dispatch = createEventDispatcher();

    function start() {
        dispatch("navigate", "board");
    }

    function showcase() {
        dispatch("navigate", "showcase");
    }
</script>

<div class="landing-container">
    <div class="content">
        <h1 class="glitch-text" data-text="CONSPIRACY">CONSPIRACY</h1>
        <h2 class="subtitle">THE TRUTH IS OUT THERE</h2>

        <div class="actions">
            <button class="primary-btn" on:click={start}>
                <span class="btn-text">START INVESTIGATION</span>
                <div class="btn-bg"></div>
            </button>

            <button class="secondary-btn" on:click={showcase}>
                <span class="btn-text">BROWSE ARCHIVES</span>
            </button>
        </div>
    </div>

    <div class="background-grid"></div>
    <div class="vignette"></div>
</div>

<style>
    .landing-container {
        width: 100vw;
        height: 100vh;
        background-color: #050505;
        color: #e0e0e0;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        position: relative;
        overflow: hidden;
        font-family: var(--font-typewriter), "Courier New", monospace;
    }

    .content {
        z-index: 10;
        text-align: center;
        display: flex;
        flex-direction: column;
        gap: 2rem;
        align-items: center;
    }

    h1 {
        font-size: 5rem;
        font-weight: 900;
        letter-spacing: 0.5rem;
        color: #d13b3b;
        margin: 0;
        text-transform: uppercase;
        position: relative;
        text-shadow: 0 0 10px rgba(209, 59, 59, 0.5);
    }

    .subtitle {
        font-size: 1.5rem;
        letter-spacing: 0.3rem;
        color: #888;
        margin: 0;
        text-transform: uppercase;
    }

    .actions {
        display: flex;
        gap: 2rem;
        margin-top: 2rem;
    }

    button {
        padding: 1rem 2rem;
        font-size: 1.2rem;
        font-family: inherit;
        font-weight: bold;
        cursor: pointer;
        background: transparent;
        border: 2px solid #333;
        color: #fff;
        transition: all 0.3s ease;
        position: relative;
        overflow: hidden;
        text-transform: uppercase;
        letter-spacing: 2px;
    }

    .primary-btn {
        border-color: #d13b3b;
        box-shadow: 0 0 15px rgba(209, 59, 59, 0.2);
    }

    .primary-btn:hover {
        background: #d13b3b;
        color: #000;
        box-shadow: 0 0 30px rgba(209, 59, 59, 0.6);
    }

    .secondary-btn:hover {
        border-color: #fff;
        box-shadow: 0 0 15px rgba(255, 255, 255, 0.2);
    }

    .background-grid {
        position: absolute;
        top: 0;
        left: 0;
        width: 200%;
        height: 200%;
        background-image: linear-gradient(
                rgba(20, 20, 20, 0.5) 1px,
                transparent 1px
            ),
            linear-gradient(90deg, rgba(20, 20, 20, 0.5) 1px, transparent 1px);
        background-size: 50px 50px;
        transform: perspective(500px) rotateX(60deg) translateY(-100px)
            translateZ(-200px);
        animation: grid-move 20s linear infinite;
        z-index: 1;
        opacity: 0.5;
    }

    .vignette {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: radial-gradient(circle, transparent 0%, #000 90%);
        z-index: 2;
        pointer-events: none;
    }

    @keyframes grid-move {
        0% {
            transform: perspective(500px) rotateX(60deg) translateY(0)
                translateZ(-200px);
        }
        100% {
            transform: perspective(500px) rotateX(60deg) translateY(50px)
                translateZ(-200px);
        }
    }

    .glitch-text::before,
    .glitch-text::after {
        content: attr(data-text);
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
    }

    .glitch-text::before {
        left: 2px;
        text-shadow: -1px 0 #00ffff;
        clip: rect(44px, 450px, 56px, 0);
        animation: glitch-anim 5s infinite linear alternate-reverse;
    }

    .glitch-text::after {
        left: -2px;
        text-shadow: -1px 0 #ff00ff;
        clip: rect(44px, 450px, 56px, 0);
        animation: glitch-anim2 5s infinite linear alternate-reverse;
    }

    @keyframes glitch-anim {
        0% {
            clip: rect(13px, 9999px, 81px, 0);
        }
        100% {
            clip: rect(66px, 9999px, 14px, 0);
        }
    }

    @keyframes glitch-anim2 {
        0% {
            clip: rect(42px, 9999px, 20px, 0);
        }
        100% {
            clip: rect(12px, 9999px, 92px, 0);
        }
    }
</style>
