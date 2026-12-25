import adapter from '@sveltejs/adapter-cloudflare';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import tailwindcss from '@tailwindcss/vite';
import Icons from 'unplugin-icons/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    mdsvex({ extensions: ['.svx', '.md'] }),
    sveltekit({ preprocess: vitePreprocess(), adapter: adapter() }),
    tailwindcss(),
    Icons({ compiler: 'svelte', autoInstall: true })
  ]
});
