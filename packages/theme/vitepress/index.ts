// Shared VitePress theme for the Data Navigator docs, inspector docs, and bokeh-wrapper docs.
// Sites extend this and register their own components.
import type { Theme } from 'vitepress';
import DefaultTheme from 'vitepress/theme-without-fonts';
import '../tokens.css';
// Relative path: the docs configs alias '@data-navigator/inspector' to its JS entry.
import '../../inspector/style.css';
import '../libraries.css';
import './style.css';
import Layout from './Layout.vue';

export default {
    extends: DefaultTheme,
    Layout
} satisfies Theme;
