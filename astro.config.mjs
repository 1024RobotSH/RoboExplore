// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://1024RobotSH.github.io',
  base: '/RoboExplore/',
  build: { format: 'directory' },
  vite: { plugins: [tailwindcss()] },
});
