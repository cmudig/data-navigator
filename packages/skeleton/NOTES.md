# Skeleton overhaul notes

## Model

- One document (`src/model/doc.ts`) holds data, recipe, labels, scaffold, overrides and entry.
- Every write goes through `commit` or `edit` (`src/model/state.svelte.ts`), so every edit is undoable.
- Structure, editor graph, Testing and exports all derive from `src/runtime/dn-runtime.js`.
- Manual edits are overrides keyed by node or edge id and are reapplied after every rebuild. Overrides whose ids no longer exist are listed in the Properties panel, never deleted silently.
- v1 saves load through `migrate` in `doc.ts`.

## Editor vocabulary

- Spatial view (`SpatialView.svelte`): chart image with nodes and edges at their positions.
- Structure view (`StructureView.svelte`): the Inspector tree plus a Svelte overlay that owns all interaction.
- Editor canvas: the main Editor area, full tools. Viewer canvas: top of the Schema panel, selection only.
- `app.ui.swapped` decides which view sits in which canvas. Both views take `canvas: 'editor' | 'viewer'`.
- Structural edits live in `src/model/edits.ts`. Each convenience action selects the edges it creates.
- Group order: `recipe.dimensions` for level 1, `Dim.order` for categorical divisions, `overrides.order` for everything else. `applyOrder` in the runtime re-chains siblings, so literal exports keep it.
- Group membership comes from edges: a `drill*` rule makes the source the parent (`tree()` in the runtime).

## Bugs from the audit

Status: fixed, removed (feature dropped), open.

### Prep wizard

- [fixed] A1 questions that hide themselves skipped the rest of a chapter. Next now walks a fixed question list.
- [fixed] A2 type question was relative ("does that sound right"). It now asks for the type directly.
- [fixed] A3 nothing invalidated downstream answers. Answers are read from the document, so there is nothing to go stale.
- [fixed] A4 drill-out key depended on dimension order instead of the preset label.
- [fixed] A5 bracket-key conflicts were never detected. Conflicts are computed from the keys in use.
- [fixed] A6 a rejected ID could not be restored. One ID question with all unique columns as options.
- [fixed] A7 "Create dimension" pointed at a missing question.
- [fixed] A8 Variables panel changes did not reach the schema.
- [fixed] A9 no required-answer check. Next is disabled until a dimension is chosen.
- [fixed] A10 step tabs skipped the Prep to Editor sync. There is no sync step anymore.
- [fixed] A11 the wizard's copy of settings overwrote Editor edits.
- [fixed] A12 data created in Prep never reached the Editor. Only `doc.data.rows` holds data.
- [fixed] A13 re-uploading data kept the old prep state. Uploads reset dependent parts after a confirm.
- [fixed] B1 store updates wiped unsaved wizard input.
- [fixed] B2 effects copying props into state (LabelBuilder pickers, order list).
- [fixed] B3 function-valued `$derived`.
- [fixed] B4 side effect inside an answer handler (`_id` stamping).
- [fixed] B5 auto-detected scaffold fields were written back, so "none" never stuck. Auto and None are now distinct.
- [fixed] B6 scaffold render races. Older renders are discarded.
- [fixed] D1 to D4 history gaps, step jumps on undo, unlogged drags.
- [fixed] E1 `>=` and `<=` parsing, field references in then and else, dropped leading operator.
- [fixed] E2 computed variables were always numerical and were baked into rows. Formulas are stored and evaluated in the runtime.
- [removed] E3 duplicate `_id` creation in the computed variable modal. The ID step is gone from that modal.
- [fixed] E4 "create data manually" opened the wrong modal.
- [fixed] E5 draft rows were never saved.
- [fixed] E6 label previews differed from Testing. Previews call the runtime resolver on a real node.
- [removed] E7 "interactive elements" questions had no effect.
- [fixed] F1 modal focus. Modals use the native dialog element.
- [fixed] F3 nested interactive controls in Step 0.
- [fixed] F4 shared radio names, error icon for upcoming chapters, question focus on Next and Back.
- [fixed] F5 guide graphic described a hidden root.
- [open] F2 scaffold handles are mouse only. The panel offers number inputs for the same values.

### Editor and Testing

- [fixed] 1 Testing ignored editor changes. Testing mounts the derived structure.
- [fixed] 2 schema rebuilds wiped manual edges, labels and deletions.
- [fixed] 3 manual edit flag never set. The flag and its warnings are gone.
- [fixed] 4 Properties panel edits were not undoable.
- [fixed] 5 label edits saved resolved text as the template.
- [fixed] 6 Continue to Testing skipped the entry check.
- [fixed] 7 dragging a path node left the path behind.
- [fixed] 8 stale entry node after disabling the root. Entry falls back to root or first dimension with a warning.
- [fixed] 9 renaming a node id could overwrite another node. Generated ids are read only; manual ids check for collisions.
- [fixed] 10 scaffold handles ignored zoom.
- [fixed] 11 hover and focus fought each other.
- [fixed] 12 toggling keyboard mode rebuilt everything.
- [fixed] 13 wrong focus target on move.
- [fixed] 14 global keydown handler in Testing. Keys are handled on the focused node.
- [fixed] 15 mixed selections showed nothing.
- [fixed] 16 rendering strategy dropdown. Removed, since nothing read it.
- [fixed] 17 Testing overlay differed from the editor.
- [fixed] 18 entry modal listed every leaf and pointed at the wrong step.
- [fixed] 19 touch started a lasso on nodes.
- [fixed] 20 duplicate default labels.
- [fixed] canvas was not focusable, so its keyboard shortcuts never ran.
- [fixed] clustered bars, stack order and point sizes. Positions now come from the Vega scenegraph.
- [fixed] numeric bins overlapped at edges and group boxes ignored padding.
- [fixed] chat-driven moves showed no focus indicator. Every node renders a path, one indicator style.
- [fixed] scoped `.dark` selectors were stripped by Svelte, so dark styles never applied.
- [removed] automatic padding fit. It ran silently and misread legends. The Estimate button remains.
- [removed] Extract Values, value extractor, unused scaffold adapters, StructureSummary.
- [open] GuideGraphic still draws 18 inline SVGs.

### Round 2

- [fixed] G1 examples always landed on Upload. Each example has a target step; loaded sessions go to `stepFor`.
- [fixed] G2 prep could not be skipped. Skip prep fills unanswered parts with `prepDefaults` (pattern from the docs decision rule).
- [fixed] G3 data without an image was a dead end. The wizard builds a Vega-Lite chart (encodings or pasted spec) and nodes follow its marks.
- [fixed] G4 tools reset after each use; Select hid a separate Nodes/Edges toggle.
- [fixed] G5 no bulk edge creation. Fan, dimension (ordered chain) and clique from a selection; parent grouping from a fan.
- [fixed] G6 multi-edge editing overwrote mixed rules. Edges are grouped by rule set; mixed selections warn and edit per group.
- [fixed] G7 no way to reorder groups or add nodes by level. Structure view slots, drag and row bands.
- [fixed] G8 nodes without a description were not flagged. Red star, panel warning and a Testing warning.
- [fixed] G9 Properties panel did not scroll (`.workspace > aside` overflow beat `.workspace-panel`).
- [fixed] G10 warnings above the canvas pushed it around while editing. Collapsed into one line.
- [open] Leaves are never reorderable. Structure view rows use one y per level, so the leaf grid only offers its first row as a band.
- [open] Built charts with aggregate or binned specs cannot match marks to rows.

### Round 3

- [fixed] H1 a compressed dimension (list pattern) crashed `applyGeometry` once a scaffold existed, emptying the structure. This was the "bar chart" padding failure.
- [fixed] H2 Estimate padding misread stacked bars (stacks merge into one blob) and legends. Rects now anchor on outer edges, points on centres, lines on long strokes, and detections are filtered by the scaffold's own mark size.
- [fixed] H3 line and area charts forced an offset line through every point for every group, including the root. Strategies are explicit now (`boundingRect`, `convexHull`, `unionOfAll`, `line`, ranges) and defaults come from mark type and channel (`groupDefaults` in the runtime).
- [fixed] H4 nav keys ignored encoding direction. Dimensions carry `channel`; x gets ←/→, y ↑/↓, a color series ↑/↓ or [ / ]. Testing has a swap panel.
- [fixed] H5 nodes added in the structure view were placed by hand and colored wrong. The Inspector copy now gives them `dimensionLevel` and division membership, so it lays them out itself.
- [fixed] H6 drop targets used bounding boxes. They now hit-test the drawn outline and echo it, padded and dashed.
- [fixed] H7 built charts had no Scaffold. Opening it seeds exact padding from the built view.

### Round 4

- [fixed] I1 the scaffold no longer fitted itself. Round 1 removed the automatic fit; it is back, and runs when the Editor opens: for an uploaded image Skeleton creates the scaffold if needed, fits the padding once per chart type, field and box setting, then checks the result on the next render. A fit that misses by more than max(4 px, 1% of the plot) is rolled back and the reason is shown. "Fit to image again" re-runs it.
- [fixed] I2 titles, tick labels and outside legends could be read as marks. Detection now finds the plot frame (lowest long dark horizontal run, leftmost long dark vertical run) and ignores marks outside it.
- [changed] I3 outline, padding, point size and key defaults live in `src/model/assumptions.json`, layered as marks, then groupings and patterns, then chart types and their channels. `src/model/assumptions.ts` resolves them; Scaffold panel edits win over all layers and "Use defaults" clears them. Line series divisions use padding 14, and point and line leaves get a 4 px ring.

### Round 5

- [fixed] J1 a pair stored in reverse order (for example `[down, up]`) showed no selected keys in Testing. `presetOf` matches either order; order is the direction.
- [added] J2 Testing's keys panel has a ⇄ toggle that flips which key moves forward, and picking another pair keeps the direction.
- [changed] J3 dimensions and divisions default to union of parts; bounding rect is only for the root.
- [changed] J4 the connect dialog defaults to "No, just move it".
- "Follow the line" is the core library's `offsetLinePath` (`packages/data-navigator/src/geometry.ts`), so nothing to add there.

### Round 6

- [added] K1 Testing's "Info for current node" has "Edit the structure at this node": keys for the node's dimension (or between dimensions at the top, without swapping), its outline style and padding, and its announcement template (every node at this level, or just this one).
- [fixed] K2 Testing re-mounted navigation on every change, losing the current node and the text chat. It now calls `mount().update`, so edits are testable in place.
- [added] K3 "Re-focus last element" sits next to "Enter navigation area" and is enabled whenever the chart has lost focus.
- [fixed] K5 swapping key pairs carried one dimension's flip to the other. The flip belongs to the dimension: a swap sends the base pair, and each dimension keeps its own direction.
- [changed] K4 `OutlineControls.svelte` is shared by the Scaffold panel and the node editor; `NavKeysPanel.svelte` takes `only`, `between` and `title`.

## Assistant

- `src/assistant/SKILL.md` is the system prompt. `assistant.svelte.ts` runs a manual tool loop against the Messages API with plain `fetch` (no new dependency), `claude-opus-5-5` by default, effort `medium`, and server-side fallbacks on.
- Two tools only: `read` (document or built structure) and `write` (document paths under `recipe`, `overrides`, `entry`, `chart.description`, `chart.type`, `scaffold`). Writes go through `edit`, so they are undoable; a write that empties the structure is undone.
- Every write is logged with before and after values, and the after value can be edited and re-applied.
- The API key stays in memory unless "Remember on this device" is checked (localStorage).

## Core library: suggested fixes

Nothing below is changed yet. Ordered by how much each fix matters.

### Tier 1: critical, fix first

1. **Numeric binning can hang.** `structure.ts` `scaffoldDimensions`: numeric strings ("2015") turn the bin bound into string concatenation, and all-equal values give an interval of 0. Either way the `for (i …; i += interval)` loop never ends. Fix: coerce with `Number(…)` in `setExtents`, the bin loop and the default sort, and skip subdividing when the interval is not a positive finite number. Skeleton keeps its `stamp()` coercion either way.
2. **No focus indicator above or left of the origin.** `rendering.ts:194–204` sizes path svgs as `width + x + 10` by `height + y + 10`, so negative x or y gives a negative size. Fix: build the svg box from `left0 = min(0, x - 5)`, `top0 = min(0, y - 5)`, set the viewBox to start there and offset the svg by `left0 - x`, `top0 - y`. Output is unchanged for x, y ≥ 5.
3. **Numeric `sortFunction` breaks binning.** Bins assume ascending values, so a descending sort puts every row in the last bin. Fix: always bin on an ascending copy, then apply `sortFunction` to the values in each division and to the division order. Skeleton can then drop its `adjustDimensions` reverse workaround in `toOptions`.
4. **Quick win:** add `'singleSquare'` to `RenderingStrategy` (`data-navigator.ts:376`); it is the untyped default.

### Tier 2: unlocks doing things properly

5. **One key, many rules.** `input.ts` binds each key to one rule (last wins), so two rules on a key shadow each other. That is why multi-dimension drill-out uses W, J and \ instead of Backspace. Fix: bind keys to a list of rules and accept `keydownValidator(e, currentId?)`, returning the first rule that moves from that node (without an id, return what it returns today). Then Skeleton uses Backspace for every `drill-out-<dim>`, computes key conflicts per node instead of by name, and the bokeh wrapper passes its current node. Update `docs/getting-started/input.md` and `docs/api/index.md`.
6. **Numeric division ids.** `structure.ts:568–590` calls `divisionNodeIds(key, upper, upper)`: the index is the bound again and the range is missing. Fix: call `divisionNodeIds(key, upper, index, [lower, upper])`, and the same for `divisionRenderIds`. Existing `(key, value)` callers in the docs keep working. Skeleton could then give bins readable, stable ids by range.
7. **Vega-Lite path uses private fields.** `structure.ts:49–50` reads `view._scenegraph` and `view._renderer._origin`. Fix: use `view.scenegraph()`, `view.origin()` and `view.padding()`, falling back to the private fields, and add `vegaLiteView` and the inclusion-criteria options to the `StructureOptions` types.
8. **Duplicate rules.** The first child's drill edge carries `drill-out, drill-in, drill-out, drill-in` because `createEdge` is called twice. Fix: in `checkEdgeRules` (`structure.ts:713`), add only rules the edge does not have.
9. **Inspector API and order.** No click or hover API, and divisions follow `structure.nodes` order instead of `dimension.divisions`. Fix: `onNodeClick(id, event)` and `onNodeHover(id | null)` options in `inspector.js`, and order level-2 divisions by `dimensions[key].divisions` in `tree-graph.js`. Skeleton can then drop its own circle listeners in `StructureView` and Testing.

### Tier 3: later or cosmetic

10. `DimensionBehavior` has no division-extents setting.
11. `genericEdges` attach to every node unless a conditional is given; a safer default would require one. Per-pair edges are easy to add directly meanwhile.
12. The bokeh wrapper overlays one whole-plot box; it could adopt the Skeleton runtime and the `bokeh` adapter.
13. Inspector: nodes without `dimensionLevel` are laid out as leaves or stacked bottom right, and there is no resize API. Skeleton places hand-made nodes itself for now.

### By design

- Only the first child's drill edge is listed on the parent; the others appear only on the child. Drill-in is meant to reach the first child, so this stays. Skeleton's `tree()` reads every edge.

## Export

- Literal: `structure.json` with labels and positions baked in, `index.html`, `dn-runtime.js`, chart image.
- Pattern: `pattern.json`, `dn-runtime.js`, `adapters.js`, sample `data.json`, and a usage file per renderer and framework.
- Lifecycle: `connect()` returns `refresh()` for re-renders, `setData(rows)` for new data, `destroy()`, and re-measures on resize.
- Leaf-level edits and pinned positions do not carry over to patterns and are listed in the Export step.

| Adapter  | Technique                                       | Tested with                            |
| -------- | ----------------------------------------------- | -------------------------------------- |
| `dom`    | bound data or `data-dn-key` plus bounding boxes | d3 7.9, plain SVG                      |
| `scales` | the chart's own scales                          | d3-scale 7                             |
| `vega`   | public scenegraph, origin and padding           | vega 6.2, vega-lite 6.4, vega-embed 7  |
| `bokeh`  | frame scales                                    | written for BokehJS 3.7.3, not yet run |

Current releases at the time of writing: vega 6.4.0, vega-lite 6.5.0, vega-embed 7.3.0, BokehJS 3.10.2, d3 7.9.2, React 19.3.1, Svelte 5.57.3, Observable Plot 0.6.19, Recharts 3.10.1, LayerCake 11.0.0, ECharts 6.1.0, Chart.js 4.6.1. Exported pages pin CDN versions by major only.

## Sample data

`public/climate.json`: New York, London and Sydney by month, 1991–2020 normals from the Wikipedia climate tables. New York: NOAA, Central Park (sunshine is 1961–1990, rain days count days with 0.01 in or more). London: Met Office, Greenwich Park. Sydney: Bureau of Meteorology, Observatory Hill. Rain days for London and Sydney count days with 1 mm or more.

## Open

- Run the `bokeh` adapter against a live BokehJS page.
- Re-save `public/*.zip` in the v2 format (they load through the migrator today).
