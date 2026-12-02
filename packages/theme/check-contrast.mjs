// Checks token pairs in tokens.css against WCAG contrast minimums in every mode.
// Text needs 4.5:1. Edges of controls, focus, link underlines, and chart outlines need 3:1.
import { readFileSync } from 'node:fs';

const css = readFileSync(new URL('./tokens.css', import.meta.url), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// Collect { media, selector, decls } for every rule, one level of @media deep.
const rules = [];
const readRules = (src, media) => {
    let i = 0;
    while (i < src.length) {
        const open = src.indexOf('{', i);
        if (open === -1) break;
        // anything before the last ';' is an @import or similar statement
        const head = src.slice(i, open).split(';').pop().trim();
        let depth = 1;
        let j = open + 1;
        while (depth && j < src.length) {
            if (src[j] === '{') depth++;
            if (src[j] === '}') depth--;
            j++;
        }
        const body = src.slice(open + 1, j - 1);
        if (head.startsWith('@media')) readRules(body, head);
        else if (!head.startsWith('@')) {
            const decls = {};
            for (const [, name, value] of body.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) decls[name] = value.trim();
            rules.push({ media, selector: head, decls });
        }
        i = j;
    }
};
readRules(css, null);

const pick = (media, selector) =>
    Object.assign({}, ...rules.filter(r => r.media === media && r.selector === selector).map(r => r.decls));
const MORE = '@media (prefers-contrast: more)';
const light = pick(null, ':where(:root)');
const dark = { ...light, ...pick(null, ':where(:root.dark)') };
const modes = {
    light,
    dark,
    'light + more contrast': { ...light, ...pick(MORE, ':where(:root:not(.dark))') },
    'dark + more contrast': { ...dark, ...pick(MORE, ':where(:root.dark)') }
};

const resolve = (tokens, name, seen = new Set()) => {
    const value = tokens[name];
    if (!value || seen.has(name)) return null;
    seen.add(name);
    const ref = value.match(/^var\((--[\w-]+)\)$/);
    return ref ? resolve(tokens, ref[1], seen) : value;
};
const luminance = hex => {
    let h = hex.replace('#', '');
    if (h.length === 3) h = [...h].map(c => c + c).join('');
    const [r, g, b] = [0, 2, 4].map(k => {
        const c = parseInt(h.slice(k, k + 2), 16) / 255;
        return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
    const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
};

const TEXT = 4.5;
const EDGE = 3;
const pairs = [
    // text
    ['--dn-text', '--dn-bg', TEXT],
    ['--dn-text', '--dn-surface', TEXT],
    ['--dn-text-muted', '--dn-bg', TEXT],
    ['--dn-text-muted', '--dn-surface', TEXT],
    ['--dn-heading', '--dn-bg', TEXT],
    ['--dn-heading', '--dn-surface', TEXT],
    ['--dn-heading', '--dn-highlight', TEXT],
    ['--dn-link', '--dn-bg', TEXT],
    ['--dn-link', '--dn-surface', TEXT],
    ['--dn-code', '--dn-bg', TEXT],
    ['--dn-code', '--dn-surface', TEXT],
    ['--dn-accent', '--dn-bg', TEXT],
    ['--dn-accent', '--dn-surface', TEXT],
    ['--dn-accent', '--dn-accent-soft', TEXT],
    ['--dn-text', '--dn-accent-soft', TEXT],
    ['--dn-on-accent', '--dn-accent', TEXT],
    ['--dn-on-accent', '--dn-accent-hover', TEXT],
    ['--dn-success', '--dn-bg', TEXT],
    ['--dn-success', '--dn-success-soft', TEXT],
    ['--dn-warning', '--dn-bg', TEXT],
    ['--dn-warning', '--dn-warning-soft', TEXT],
    ['--dn-danger', '--dn-bg', TEXT],
    ['--dn-danger', '--dn-danger-soft', TEXT],
    ['--dn-footer-text', '--dn-footer-bg', TEXT],
    // text and links inside tinted blocks (custom blocks, badges, chips)
    ['--dn-text', '--dn-success-soft', TEXT],
    ['--dn-text', '--dn-warning-soft', TEXT],
    ['--dn-text', '--dn-danger-soft', TEXT],
    ['--dn-text', '--dn-highlight', TEXT],
    ['--dn-link', '--dn-accent-soft', TEXT],
    ['--dn-link', '--dn-warning-soft', TEXT],
    ['--dn-link', '--dn-danger-soft', TEXT],
    ['--dn-text-muted', '--dn-accent-soft', TEXT],
    ['--dn-success', '--dn-surface', TEXT],
    ['--dn-warning', '--dn-surface', TEXT],
    ['--dn-danger', '--dn-surface', TEXT],
    // edges
    ['--dn-control', '--dn-bg', EDGE],
    ['--dn-control', '--dn-surface', EDGE],
    ['--dn-link-underline', '--dn-bg', EDGE],
    ['--dn-link-underline', '--dn-surface', EDGE],
    ['--dn-focus', '--dn-bg', EDGE],
    ['--dn-focus', '--dn-surface', EDGE],
    ['--dn-focus', '--dn-focus-halo', EDGE],
    ['--dn-focus-image', '--dn-focus-image-halo', EDGE],
    ['--dn-accent-light', '--dn-bg', EDGE],
    ['--dn-footer-underline', '--dn-footer-bg', EDGE],
    ['--dn-footer-text', '--dn-footer-bg', EDGE],
    // charts: outlines against the surface and their own fill. The focus halo sits between
    // the indicator and any mark, so focus is checked against the halo above, not each fill.
    ...[0, 1, 2, 3, 4].flatMap(n => [
        [`--dn-chart-${n}-stroke`, '--dn-chart-surface', EDGE],
        [`--dn-chart-${n}-stroke`, `--dn-chart-${n}-fill`, EDGE]
    ]),
    ['--dn-chart-grey-stroke', '--dn-chart-surface', EDGE],
    ['--dn-chart-grey-stroke', '--dn-chart-grey-fill', EDGE],
    ['--dn-chart-accent', '--dn-chart-surface', EDGE],
    ['--dn-chart-axis', '--dn-chart-surface', EDGE],
    ['--dn-chart-text', '--dn-chart-surface', TEXT],
    ['--dn-chart-muted', '--dn-chart-surface', TEXT]
];

let failures = 0;
for (const [mode, tokens] of Object.entries(modes)) {
    const lines = [];
    for (const [fg, bg, min] of pairs) {
        const a = resolve(tokens, fg);
        const b = resolve(tokens, bg);
        if (!a || !b || !a.startsWith('#') || !b.startsWith('#')) {
            lines.push(`  missing  ${fg} on ${bg} (${a} / ${b})`);
            failures++;
            continue;
        }
        const r = ratio(a, b);
        if (r < min) {
            lines.push(`  FAIL     ${fg} ${a} on ${bg} ${b}: ${r.toFixed(2)} < ${min}`);
            failures++;
        } else if (process.argv.includes('--all')) {
            lines.push(`  ok       ${fg} on ${bg}: ${r.toFixed(2)}`);
        }
    }
    console.log(`${mode}: ${lines.length ? '' : 'all pairs pass'}`);
    if (lines.length) console.log(lines.join('\n'));
}
if (failures) {
    console.log(`\n${failures} problem(s)`);
    process.exit(1);
}
