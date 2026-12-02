<script lang="ts">
    import { app, goTo } from '../../model/state.svelte';

    const steps = ['Upload', 'Prep', 'Editor', 'Testing', 'Export'].map((label, index) => ({ label, index }));
    const currentStep = $derived(app.ui.step);

    function onKeydown(e: KeyboardEvent, index: number) {
        const target = { ArrowRight: Math.min(index + 1, steps.length - 1), ArrowLeft: Math.max(index - 1, 0), Home: 0, End: steps.length - 1 }[e.key];
        if (target === undefined) return;
        e.preventDefault();
        goTo(target);
        document.getElementById(`tab-${target}`)?.focus();
    }
</script>

<nav class="step-nav" aria-label="Workflow steps">
    <div class="step-nav-inner" role="tablist">
        {#each steps as step}
            <button
                id="tab-{step.index}"
                role="tab"
                aria-selected={currentStep === step.index}
                aria-controls="step-panel-{step.index}"
                tabindex={currentStep === step.index ? 0 : -1}
                class="step-tab"
                class:active={currentStep === step.index}
                onclick={() => goTo(step.index)}
                onkeydown={(e) => onKeydown(e, step.index)}
            >
                <span class="step-number" aria-hidden="true">{step.index}</span>
                <span class="step-label">{step.label}</span>
            </button>
        {/each}
    </div>
</nav>

<style>
    .step-nav {
        background: var(--dn-surface);
        border-bottom: 1px solid var(--dn-border);
        padding: 0 calc(var(--dn-space) * 3);
    }

    /* Tabs wrap onto a second row on narrow screens, at high zoom, or with large text. */
    .step-nav-inner {
        display: flex;
        flex-wrap: wrap;
        gap: calc(var(--dn-space) * 0.5);
        padding: calc(var(--dn-space) * 1) 0;
        /* Keyboard arrow navigation: roving tabindex pattern */
    }

    .step-tab {
        display: flex;
        align-items: center;
        gap: calc(var(--dn-space) * 0.75);
        padding: calc(var(--dn-space) * 0.625) calc(var(--dn-space) * 1.75);
        border: 2px solid transparent;
        background: transparent;
        color: var(--dn-text-muted);
        font-size: 0.875rem;
        font-weight: 500;
        border-radius: var(--dn-radius);
        white-space: nowrap;
        flex-shrink: 0;
        cursor: pointer;
        min-height: 36px;
        /* override global min-height for compact tabs */
        transition: background 0.15s, color 0.15s;
    }

    .step-tab:hover:not(.active) {
        background: var(--dn-accent-soft);
        color: var(--dn-text);
    }

    .step-tab.active {
        background: var(--dn-accent);
        color: var(--dn-on-accent);
        border-color: var(--dn-accent);
    }

    .step-tab:focus-visible {
        outline: var(--dn-focus-width) solid var(--dn-focus);
        outline-offset: 2px;
    }

    .step-number {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 1.67em;
        height: 1.67em;
        border-radius: 50%;
        font-size: 0.75rem;
        font-weight: 700;
        background: rgba(0, 0, 0, 0.12);
        flex-shrink: 0;
    }

    .step-tab.active .step-number {
        background: rgba(255, 255, 255, 0.25);
    }

    @media (max-width: 640px) {
        .step-nav {
            padding: 0 calc(var(--dn-space) * 1.5);
        }

        .step-tab {
            padding: calc(var(--dn-space) * 0.5) calc(var(--dn-space) * 1.25);
            font-size: 0.8125rem;
        }
    }
</style>
