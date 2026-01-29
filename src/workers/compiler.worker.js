import * as Babel from '@babel/standalone';
import ReactCompilerPlugin from 'babel-plugin-react-compiler';

// Polyfill for require.resolve since we're in a browser environment
// babel-plugin-react-compiler tries to access require.resolve
if (typeof self !== 'undefined') {
    if (typeof self.require === 'undefined' || typeof self.require === 'string') {
        // Create a proper require function object
        self.require = function (id) {
            throw new Error(`require('${id}') is not available in browser environment`);
        };
        self.require.resolve = function (id) {
            // Return a dummy path - React Compiler might check for this
            return '/virtual-module/' + id;
        };
        // Add a cache object that some tools expect
        self.require.cache = {};
    }
}

self.addEventListener('message', ({ data }) => {
    const { code, config } = data;

    try {
        // Basic validation
        if (!code || !code.trim()) {
            self.postMessage({ type: 'success', code: '', logs: [] });
            return;
        }

        const start = performance.now();
        let logs = [];

        // Custom logger to capture compiler output
        const logger = {
            logEvent: (filename, event) => {
                logs.push({ level: 'info', ...event });
            },
        };

        const compilerConfig = {
            ...config,
            logger: logger,
        };

        const result = Babel.transform(code, {
            filename: 'PlaygroundComponent.js',
            presets: [
                ['react', { runtime: 'automatic' }] // Use automatic runtime
            ],
            plugins: [
                [ReactCompilerPlugin, compilerConfig]
            ],
            // Ensure we get the code back
            minified: false,
            ast: false, // Can enable if we want to show AST
            sourceMaps: false,
        });

        const end = performance.now();

        self.postMessage({
            type: 'success',
            code: result.code,
            logs: logs,
            duration: end - start,
        });
    } catch (error) {
        self.postMessage({
            type: 'error',
            message: error.message,
        });
    }
});
