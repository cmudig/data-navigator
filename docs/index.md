---
title: Data Navigator
titleTemplate: Accessible Data Navigation
sidebar: false
aside: false
editLink: false
prev: false
next: false
pageClass: dn-home
---

<script setup>
const charts = [{ id: 'bar', label: 'Vertical bar', load: () => import('./patterns/charts/list-bar.js') }];
</script>

# <span class="dn-mark">Data Navigator</span>

<p class="dn-lead">A JavaScript library for keyboard, screen reader, and multi-modal navigation of data structures and visualizations.</p>

<div class="dn-columns">
<div>

Data Navigator renders a semantic, navigable structure on top of any graphic. People can move through it with a keyboard, a screen reader, touch, voice, text, or any input you connect, and you decide how the structure is shaped.

```bash
npm install data-navigator
```

<div class="dn-actions">

[Get started](/getting-started/){.dn-button .primary}
[Try the demo](/demo){.dn-button}
[GitHub](https://github.com/cmudig/data-navigator){.dn-button}

</div>
</div>
<figure class="dn-figure">

![Data Navigator provides visualization toolkits with rich, accessible navigation structures, robust input handling, and flexible, semantic rendering.](/data_navigator.png)

</figure>
</div>

## Try it

Press **Enter navigation area** under the chart, or type `enter` in the text chat. Arrow keys move between bars, and the inspector shows where you are in the structure.

<PatternDemo id="home" :charts="charts" />

## What it does

Data Navigator has three parts. You can use them together or on their own.

| Part      | What it does                                                                                            |
| --------- | ------------------------------------------------------------------------------------------------------- |
| Structure | Builds list, tree, spatial, or graph-based navigation structures that make sense for your data.         |
| Input     | Turns keyboard, touch, voice, gesture, and custom input into one set of commands.                       |
| Rendering | Renders accessible HTML over any visualization, whether it is drawn with SVG, canvas, images, or WebGL. |

It works with any visualization library (D3, Vega-Lite, Bokeh, and others) and any web framework (React, Svelte, Vue, and others).

## Introduction video

An overview of what Data Navigator does, why we made it, and what we hope it is used for:

<div style="position: relative; overflow: hidden; width: 100%; padding-top: 56.25%; margin: 2rem 0;">
  <iframe
    style="position: absolute; top: 0; left: 0; bottom: 0; right: 0; width: 100%; height: 100%;"
    src="https://www.youtube-nocookie.com/embed/-vl982QjVQ0?si=MXAb-VPHpAaLeVw6&cc_lang_pref=en&cc_load_policy=1"
    title="YouTube video player - Data Navigator Introduction"
    frameborder="0"
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
    allowfullscreen
  ></iframe>
</div>

## Why Data Navigator?

Modern data visualization accessibility faces 3 challenges in design and development that we wanted to help practitioners and researchers tackle:

1. **Navigable structure is hard to build** for data visualizations. Structure is important for understanding and usability but is often ignored.
2. **Only mouse input is treated well** (with sporadic support for touch or screen reader input). Many other input modalities are unaddressed!
3. **Visualizations are often rendered as semantic-less SVG or raster** (pngs, canvas, etc). If semantics are added at all they end up using low-level SVG, which is often not appropriate. Semantics help understanding and add functional interactivity.

## Advantages of Data Navigator

Data Navigator uses a **graph-based infrastructure**, comprised of nodes and edges. This allows us to do two really interesting things: create almost any other possible structure (list, hierarchy, spatial, network, etc) and prioritize direct relationships among data points. This underlying infrastructure is different from HTML's, which prioritizes hierarchies and not direct relationships.

It might seem like anarchy to design a low-level building block like this, but this is actually philosophically more empowering: designers and developers can add the structure and order that make the most sense for what they are doing, rather than try to make everything fit into a hierarchy.

Data Navigator allows designers and developers to express both **rich and unique structures** in ways that can handle making an entire library of charts more accessible or even take on unaddressed or bespoke visualizations.

And navigation of a structure can also be built to fit: Data Navigator abstracts **navigation rules into namespaces**, like "commands." Commands can be entirely customized to suit the needs of the structure they support. The advantage of this abstraction is that Data Navigator can be made to work with nearly any input modality as long as input is validated and converted into an existing command.

And lastly, Data Navigator can create an **accessible rendering layer** (using semantic HTML) on top of any existing visuals (or no visuals at all). This approach lets designers and developers fully control how navigation looks and feels for both screen readers and other input modalities without relying on whatever was used to render the original visualization (SVG, png, canvas, etc). This means that interactive elements in a visualization can be real "button" elements and not an SVG rectangle made from scratch to emulate a button.

## Related tools

<ul class="dn-list">
<li>

[Skeleton](https://dig.cmu.edu/data-navigator/skeleton/)<br />
An app for building and testing a navigation structure for a chart in your browser, then exporting it.

</li>
<li>

[Inspector](https://dig.cmu.edu/data-navigator/inspector/)<br />
Draws a structure as a graph so you can see where you are while you navigate and debug what you built.

</li>
<li>

[Bokeh Wrapper](https://dig.cmu.edu/data-navigator/bokeh-wrapper/)<br />
Adds Data Navigator to Bokeh charts with one function call.

</li>
<li>

[Research paper](https://www.frank.computer/data-navigator/)<br />
Data Navigator: An Accessibility-Centered Data Navigation Toolkit. IEEE Transactions on Visualization and Computer Graphics, 2023.

</li>
</ul>

## Cite our work

```bibtex
@article{2023-elavsky-data-navigator,
  title = {{Data Navigator}: An Accessibility-Centered Data Navigation Toolkit},
  publisher = {{IEEE}},
  author = {Frank Elavsky and Lucas Nadolskis and Dominik Moritz},
  journal = {{IEEE} Transactions on Visualization and Computer Graphics},
  year = {2023},
  url = {http://dig.cmu.edu/data-navigator/}
}
```

More links: [npm package](https://www.npmjs.com/package/data-navigator) and [source and issues on GitHub](https://github.com/cmudig/data-navigator).
