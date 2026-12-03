// https://vitepress.dev/guide/custom-theme
import type { Theme } from 'vitepress';
import SharedTheme from '@data-navigator/theme/vitepress';

// Import our custom components
import Example from './components/Example.vue';
import LiveExample from './components/LiveExample.vue';
import PatternDemo from './components/PatternDemo.vue';

export default {
    extends: SharedTheme,
    enhanceApp({ app }) {
        // Register global components so they can be used in markdown
        app.component('Example', Example);
        app.component('LiveExample', LiveExample);
        app.component('PatternDemo', PatternDemo);
    }
} satisfies Theme;
