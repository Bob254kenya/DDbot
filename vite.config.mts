import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteStaticCopy } from 'vite-plugin-static-copy';
import path from 'path';

// Plugin to load .xml files as raw text
const rawXmlPlugin = () => {
  return {
    name: 'raw-xml',
    transform(code, id) {
      if (id.endsWith('.xml')) {
        return {
          code: `export default ${JSON.stringify(code)};`,
          map: null,
        };
      }
    },
  };
};

export default defineConfig({
  plugins: [
    react(),
    rawXmlPlugin(),
    viteStaticCopy({
      targets: [
        {
          src: 'node_modules/@deriv/deriv-charts/dist/*',
          dest: 'js/smartcharts/',
          globOptions: {
            ignore: ['**/*.LICENSE.txt']
          }
        },
        { src: 'node_modules/@deriv/deriv-charts/dist/chart/assets/*', dest: 'assets/' },
        { src: 'node_modules/@deriv/deriv-charts/dist/chart/assets/fonts/*', dest: 'assets/fonts/' },
        { src: 'node_modules/@deriv/deriv-charts/dist/chart/assets/shaders/*', dest: 'assets/shaders/' },
      ],
    }),
  ],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@/external': path.resolve(__dirname, './src/external'),
      '@/components': path.resolve(__dirname, './src/components'),
      '@/hooks': path.resolve(__dirname, './src/hooks'),
      '@/utils': path.resolve(__dirname, './src/utils'),
      '@/constants': path.resolve(__dirname, './src/constants'),
      '@/stores': path.resolve(__dirname, './src/stores'),
      // Add aliases for SCSS imports that don't use @
      'components': path.resolve(__dirname, './src/components'),
      'external': path.resolve(__dirname, './src/external'),
      // Add node_modules resolution for react and react-dom to ensure single instance
      react: path.resolve(__dirname, './node_modules/react'),
      'react-dom': path.resolve(__dirname, './node_modules/react-dom'),
    },
  },
  define: {
    'process.env': {
      TRANSLATIONS_CDN_URL: JSON.stringify(process.env.TRANSLATIONS_CDN_URL || ''),
      R2_PROJECT_NAME: JSON.stringify(process.env.R2_PROJECT_NAME || ''),
      CROWDIN_BRANCH_NAME: JSON.stringify(process.env.CROWDIN_BRANCH_NAME || ''),
      TRACKJS_TOKEN: JSON.stringify(process.env.TRACKJS_TOKEN || ''),
      APP_ENV: JSON.stringify(process.env.APP_ENV || 'development'),
      REF_NAME: JSON.stringify(process.env.REF_NAME || ''),
      REMOTE_CONFIG_URL: JSON.stringify(process.env.REMOTE_CONFIG_URL || ''),
      GD_CLIENT_ID: JSON.stringify(process.env.GD_CLIENT_ID || ''),
      GD_APP_ID: JSON.stringify(process.env.GD_APP_ID || ''),
      GD_API_KEY: JSON.stringify(process.env.GD_API_KEY || ''),
      DATADOG_SESSION_REPLAY_SAMPLE_RATE: JSON.stringify(process.env.DATADOG_SESSION_REPLAY_SAMPLE_RATE || ''),
      DATADOG_SESSION_SAMPLE_RATE: JSON.stringify(process.env.DATADOG_SESSION_SAMPLE_RATE || ''),
      DATADOG_APPLICATION_ID: JSON.stringify(process.env.DATADOG_APPLICATION_ID || ''),
      DATADOG_CLIENT_TOKEN: JSON.stringify(process.env.DATADOG_CLIENT_TOKEN || ''),
      RUDDERSTACK_KEY: JSON.stringify(process.env.RUDDERSTACK_KEY || ''),
      GROWTHBOOK_CLIENT_KEY: JSON.stringify(process.env.GROWTHBOOK_CLIENT_KEY || ''),
      GROWTHBOOK_DECRYPTION_KEY: JSON.stringify(process.env.GROWTHBOOK_DECRYPTION_KEY || ''),
    },
  },
  server: {
    port: 5000,
    host: '0.0.0.0',
    headers: {
      'Cross-Origin-Opener-Policy': 'unsafe-none',
      'Cross-Origin-Embedder-Policy': 'unsafe-none',
      'Cache-Control': 'no-cache',
    },
  },
  css: {
    preprocessorOptions: {
      scss: {
        // Use includePaths for legacy compatibility if needed, 
        // though loadPaths is the modern one.
        includePaths: [path.resolve(__dirname, 'src')],
        // Ensure source maps are enabled for SCSS
        sourceMap: true,
      },
    },
  },
  build: {
    rollupOptions: {
      output: {
        chunkFileNames: 'js/[name].[hash].js',
        entryFileNames: 'js/[name].[hash].js',
        assetFileNames: (assetInfo) => {
          if (assetInfo.name === 'sw.js') {
            return '[name].js';
          }
          return 'assets/[name].[hash][extname]';
        },
      },
    },
  },
});
