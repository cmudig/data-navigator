<script setup>
import DefaultTheme from 'vitepress/theme-without-fonts';
import { onMounted, watch, nextTick } from 'vue';
import { useRoute } from 'vitepress';

const route = useRoute();

function ensureMainLandmark() {
    const vpContent = document.getElementById('VPContent');
    if (!vpContent) return;
    // Only add role="main" if the page doesn't already have a <main> element
    if (vpContent.querySelector('main')) {
        vpContent.removeAttribute('role');
    } else {
        vpContent.setAttribute('role', 'main');
    }
}

// VitePress marks the current nav and sidebar links with a class only.
// "page" for the link to this page, "true" for a nav section that contains it.
function markCurrentLinks() {
    const here = location.pathname.replace(/\.html$/, '').replace(/\/$/, '');
    document
        .querySelectorAll('.VPNav [aria-current], .VPSidebar [aria-current]')
        .forEach(el => el.removeAttribute('aria-current'));
    document.querySelectorAll('.VPNavBarMenuLink.active, .VPSidebarItem.is-active > .item > .link').forEach(el => {
        const path = new URL(el.href, location.href).pathname.replace(/\.html$/, '').replace(/\/$/, '');
        el.setAttribute('aria-current', path === here ? 'page' : 'true');
    });
}

function update() {
    nextTick(() => {
        ensureMainLandmark();
        markCurrentLinks();
    });
}

onMounted(update);
watch(() => route.path, update);
</script>

<template>
    <DefaultTheme.Layout>
        <template #layout-top>
            <div class="dn-top-rule" aria-hidden="true"></div>
        </template>
    </DefaultTheme.Layout>
</template>
