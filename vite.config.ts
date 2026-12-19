import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			// SvelteKit 3 dropped the built-in $lib alias. Registry source ships $lib
			// imports to consumers, so the site keeps the same alias.
			alias: { $lib: 'src/lib' },
			adapter: adapter({ runtime: 'nodejs22.x' })
		})
	]
});
