<script>
    import { createEventDispatcher } from "svelte";

    const dispatch = createEventDispatcher();

    function back() {
        dispatch("navigate", "landing");
    }

    let projects = [
        {
            id: 1,
            title: "THE MOON LANDING",
            author: "Agent Fox",
            votes: 1245,
            image: "linear-gradient(45deg, #1a1a1a, #2a2a2a)",
            description: "Analysis of shadow vectors and lighting anomalies.",
        },
        {
            id: 2,
            title: "AREA 51 MAPS",
            author: "Dr. Truth",
            votes: 892,
            image: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
            description:
                "Satellite imagery inconsistencies in the Nevada desert.",
        },
        {
            id: 3,
            title: "BIGFOOT SIGHTINGS",
            author: "CryptoHunter",
            votes: 567,
            image: "linear-gradient(to right, #141e30, #243b55)",
            description:
                "Cross-referencing global reports with thermal imaging data.",
        },
        {
            id: 4,
            title: "ATLANTIS COORDINATES",
            author: "DeepDiver",
            votes: 231,
            image: "linear-gradient(to top, #09203f, #537895)",
            description:
                "Seismic activity patterns matching ancient city layouts.",
        },
    ];

    function upvote(id) {
        projects = projects.map((p) => {
            if (p.id === id) {
                return { ...p, votes: p.votes + 1 };
            }
            return p;
        });
    }

    function downvote(id) {
        projects = projects.map((p) => {
            if (p.id === id) {
                return { ...p, votes: p.votes - 1 };
            }
            return p;
        });
    }
</script>

<div class="showcase-container">
    <header>
        <button class="back-btn" on:click={back}>&larr; BACK TO BASE</button>
        <h1 class="title">PUBLIC ARCHIVES</h1>
    </header>

    <div class="grid">
        {#each projects as project (project.id)}
            <div class="card">
                <div
                    class="card-image"
                    style="background: {project.image}"
                ></div>
                <div class="card-content">
                    <h2>{project.title}</h2>
                    <p class="author">By: {project.author}</p>
                    <p class="description">{project.description}</p>

                    <div class="vote-controls">
                        <button
                            class="vote-btn up"
                            on:click={() => upvote(project.id)}
                        >
                            ▲
                        </button>
                        <span class="vote-count">{project.votes}</span>
                        <button
                            class="vote-btn down"
                            on:click={() => downvote(project.id)}
                        >
                            ▼
                        </button>
                    </div>
                </div>
            </div>
        {/each}
    </div>
</div>

<style>
    .showcase-container {
        width: 100vw;
        height: 100vh;
        background-color: #111;
        color: #e0e0e0;
        overflow-y: auto;
        font-family: var(--font-typewriter), "Courier New", monospace;
        padding: 2rem;
        box-sizing: border-box;
    }

    header {
        display: flex;
        align-items: center;
        margin-bottom: 3rem;
        border-bottom: 1px solid #333;
        padding-bottom: 1rem;
    }

    .back-btn {
        background: transparent;
        border: none;
        color: #888;
        cursor: pointer;
        font-size: 1.2rem;
        font-family: inherit;
        text-transform: uppercase;
        transition: color 0.2s;
    }

    .back-btn:hover {
        color: #fff;
    }

    .title {
        flex-grow: 1;
        text-align: center;
        margin: 0;
        font-size: 2.5rem;
        letter-spacing: 0.5rem;
        color: #d13b3b;
        margin-right: 100px;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
        gap: 2rem;
        max-width: 1200px;
        margin: 0 auto;
    }

    .card {
        background: #1a1a1a;
        border: 1px solid #333;
        border-radius: 4px;
        overflow: hidden;
        transition:
            transform 0.2s,
            box-shadow 0.2s;
    }

    .card:hover {
        transform: translateY(-5px);
        box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
        border-color: #555;
    }

    .card-image {
        height: 150px;
        width: 100%;
        border-bottom: 1px solid #333;
    }

    .card-content {
        padding: 1.5rem;
    }

    h2 {
        margin: 0 0 0.5rem 0;
        font-size: 1.2rem;
        color: #fff;
    }

    .author {
        font-size: 0.9rem;
        color: #888;
        margin: 0 0 1rem 0;
    }

    .description {
        font-size: 0.9rem;
        line-height: 1.4;
        color: #bbb;
        margin-bottom: 1.5rem;
    }

    .vote-controls {
        display: flex;
        align-items: center;
        gap: 1rem;
        justify-content: flex-end;
        background: #111;
        padding: 0.5rem;
        border-radius: 4px;
        width: fit-content;
        margin-left: auto;
    }

    .vote-btn {
        background: transparent;
        border: none;
        color: #555;
        cursor: pointer;
        font-size: 1rem;
        transition: color 0.2s;
    }

    .vote-btn:hover {
        color: #d13b3b;
    }

    .vote-count {
        font-weight: bold;
        min-width: 30px;
        text-align: center;
    }
</style>
