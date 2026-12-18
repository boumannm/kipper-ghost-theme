import {defineConfig} from 'vite';

// Builds src/ into assets/built/, which the templates load with {{asset "built/..."}}.
// File names carry no hash: Ghost's {{asset}} helper adds its own cache-busting query.
export default defineConfig(({mode}) => ({
    base: './',
    publicDir: false,
    css: {
        devSourcemap: true,
        preprocessorOptions: {
            scss: {
                // Bootstrap 5.3 still uses Sass @import and global functions.
                quietDeps: true,
                silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function']
            }
        }
    },
    build: {
        outDir: 'assets/built',
        emptyOutDir: true,
        sourcemap: mode === 'development',
        minify: mode !== 'development',
        cssCodeSplit: false,
        assetsInlineLimit: 0,
        rolldownOptions: {
            input: 'src/js/main.js',
            output: {
                entryFileNames: 'main.js',
                assetFileNames: (asset) => {
                    const name = asset.names?.[0] ?? '';
                    if (name.endsWith('.css')) {
                        return 'main.css';
                    }
                    if (/\.(woff2?|ttf|otf)$/.test(name)) {
                        return 'fonts/[name][extname]';
                    }
                    return '[name][extname]';
                }
            }
        }
    }
}));
