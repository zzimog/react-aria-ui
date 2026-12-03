import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import mdx from '@mdx-js/rollup';
import babel from '@rolldown/plugin-babel';
import tailwindcss from '@tailwindcss/vite';
import react, { reactCompilerPreset } from '@vitejs/plugin-react';
import { defineConfig, type UserConfig } from 'vite';
import dts from 'vite-plugin-dts';
import pkg from './package.json' with { type: 'json' };

const __dirname = dirname(fileURLToPath(import.meta.url));
const basename = pkg.name;

const libConfig: UserConfig = {
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    dts({
      include: ['lib'],
      entryRoot: 'lib',
    }),
  ],
  build: {
    lib: {
      entry: resolve(__dirname, 'lib/index.ts'),
      formats: ['es'],
    },
    rolldownOptions: {
      // matching `react`, `react/*`, `react-dom`, `react-dom/*`
      // external: [/^react(-dom)?(\/.*)?$/],
      external: [
        'react',
        'react/jsx-runtime',
        'react/compiler-runtime',
        'react-dom',
        'react-dom/client',
      ],
      output: {
        preserveModules: true,
        preserveModulesRoot: 'lib',
        entryFileNames: '[name].js',
      },
    },
  },
  publicDir: false,
};

const docsConfig: UserConfig = {
  base: `/${basename}`,
  plugins: [
    mdx(),
    react(),
    tailwindcss(),
    babel({ presets: [reactCompilerPreset()] }),
  ],
  build: {
    outDir: 'docs',
    sourcemap: true,
  },
  server: {
    open: true,
    host: true,
  },
};

export default defineConfig(({ mode }) => {
  const isLib = mode.toLowerCase() === 'lib';
  const config = isLib ? libConfig : docsConfig;

  return {
    resolve: { tsconfigPaths: true },
    ...config,
  };
});
