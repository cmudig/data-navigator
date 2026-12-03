---
title: Bokeh Wrapper
sidebar: false
aside: false
prev: false
next: false
pageClass: dn-home
---

# <span class="dn-mark">Bokeh Wrapper</span>

<p class="dn-lead">Accessible data navigation for Bokeh charts, with one function call.</p>

`@data-navigator/bokeh-wrapper` adds a navigable structure and a text chat to any [Bokeh](https://bokeh.org/) chart. It works with screen readers, keyboards, and touch screens. It is part of the [Data Navigator](https://dig.cmu.edu/data-navigator/) project.

<div class="dn-actions">

[Get started](/getting-started){.dn-button .primary}
[Examples](/examples/bar-chart){.dn-button}
[npm](https://www.npmjs.com/package/@data-navigator/bokeh-wrapper){.dn-button}

</div>

## Try it

This chart was made with Bokeh, and the text chat under it came from one `addDataNavigator` call. Type `enter` in the chat, then `right` and `left` to move between fruits, or `help` to see every command.

<div style="overflow-x: auto;"><div id="home-plot" style="display: inline-block;"><div id="home-plot-inner"></div></div></div>

<div id="home-chat" style="max-width: 500px;"></div>

<script setup>
import { onMounted, onUnmounted } from 'vue';

let wrapper = null;

onMounted(async () => {
    const waitFor = (check, timeout = 5000) =>
        new Promise((resolve, reject) => {
            const start = Date.now();
            const poll = () =>
                check() ? resolve() : Date.now() - start > timeout ? reject(new Error('Timeout')) : setTimeout(poll, 50);
            poll();
        });
    await waitFor(() => typeof Bokeh !== 'undefined' && Bokeh.Plotting);

    const data = [
        { fruit: 'Apples', count: 5 },
        { fruit: 'Pears', count: 3 },
        { fruit: 'Nectarines', count: 4 },
        { fruit: 'Plums', count: 2 },
        { fruit: 'Grapes', count: 4 },
        { fruit: 'Strawberries', count: 6 }
    ];
    let highlight = null;

    const draw = () => {
        const host = document.getElementById('home-plot-inner');
        host.innerHTML = '';
        const plt = Bokeh.Plotting;
        const p = plt.figure({
            x_range: data.map(d => d.fruit),
            y_range: [0, 8],
            height: 300,
            width: 500,
            title: 'Fruit counts',
            toolbar_location: null,
            output_backend: 'svg'
        });
        p.vbar({
            x: data.map(d => d.fruit),
            top: data.map(d => d.count),
            bottom: 0,
            width: 0.8,
            color: data.map(d => (highlight === '__all__' || d.fruit === highlight ? '#1e3369' : '#aec7e8')),
            line_color: '#1e3369'
        });
        plt.show(p, '#home-plot-inner');
    };
    draw();

    const { addDataNavigator } = await import('@data-navigator/bokeh-wrapper');
    wrapper = addDataNavigator({
        plotContainer: 'home-plot',
        chatContainer: 'home-chat',
        data,
        type: 'bar',
        title: 'Fruit counts',
        xField: 'fruit',
        yField: 'count',
        compressSparseDivisions: true,
        onNavigate(node) {
            highlight = node.derivedNode && node.data?.fruit == null ? '__all__' : (node.data?.fruit ?? null);
            draw();
        },
        onExit() {
            highlight = null;
            draw();
        }
    });
});

onUnmounted(() => wrapper?.destroy());
</script>

## Quick start

```bash
npm install data-navigator @data-navigator/bokeh-wrapper
```

```js
import { addDataNavigator } from '@data-navigator/bokeh-wrapper';
import 'data-navigator/text-chat.css';

// After your Bokeh chart is rendered:
const wrapper = addDataNavigator({
    plotContainer: '#my-plot',
    data: myData
});
```

That call will:

1. Set the Bokeh plot to `inert` so screen readers skip the inaccessible output
2. Infer the chart type from your data
3. Build a navigable graph structure
4. Append a text-chat interface after the plot

## What you can change

| Option          | What it does                                                                                                 |
| --------------- | ------------------------------------------------------------------------------------------------------------ |
| `type`          | Defaults to `'auto'`, which detects bar, scatter, line, multi-line, and stacked bar charts from your fields. |
| `mode`          | `'text'` (the default) adds the text chat. `'keyboard'` adds arrow-key navigation. `'both'` adds both.       |
| `llm`           | Connect any LLM so people can ask questions about the data alongside structured navigation.                  |
| Everything else | The wrapper is a thin layer over data-navigator, so the full core API is still available when you need it.   |

The returned `structure` can be passed straight to the [Inspector](https://dig.cmu.edu/data-navigator/inspector/) to see the navigation graph while you build or debug.

::: tip Bokeh's accessibility efforts
This project is informed by the [Bokeh Accessibility Audit](https://bokeh-a11y-audit.readthedocs.io/), which documents and tracks accessibility issues in Bokeh. The audit is a separate project; read it if you want to understand the problem space more deeply (or are planning your own ecosystem-wide accessibility overhaul). The audit and this work have been supported by a [CZI Essential Open Source Software](https://chanzuckerberg.com/eoss/) (EOSS) Cycle 6 grant, "Accessible interactive data visualizations in Python with Bokeh." This wrapper's contributions have been led by Frank Elavsky, in collaboration with folks from Quansight, Anaconda, and Bokeh.
:::

## Part of Data Navigator

If you are building a custom integration or want lower-level control, the [core library](https://dig.cmu.edu/data-navigator/getting-started/) and [Inspector](https://dig.cmu.edu/data-navigator/inspector/) are available separately.
