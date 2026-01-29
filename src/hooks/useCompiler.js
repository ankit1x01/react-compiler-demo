import { useEffect, useRef } from 'react';
import usePlaygroundStore from '../store/usePlaygroundStore';

export function useCompiler() {
    const workerRef = useRef(null);
    const {
        inputCode,
        config,
        targetVersion,
        setOutputCode,
        setLogs,
        setIsCompiling,
        setCompilationDuration,
        setError
    } = usePlaygroundStore();

    useEffect(() => {
        // Initialize worker
        workerRef.current = new Worker(new URL('../workers/compiler.worker.js', import.meta.url), {
            type: 'module'
        });

        workerRef.current.onmessage = (event) => {
            const { type, code, logs, duration, message } = event.data;

            setIsCompiling(false);

            if (type === 'success') {
                setOutputCode(code);
                setLogs(logs || []);
                setCompilationDuration(duration);
                setError(null);
            } else if (type === 'error') {
                setError(message);
                setLogs([{ level: 'error', message }]);
            }
        };

        workerRef.current.onerror = (error) => {
            console.error('Worker error:', error);
            setIsCompiling(false);
            setError('Worker failed to start or crashed. Check console for details. ' + (error.message || 'Unknown error'));
        };

        return () => {
            workerRef.current?.terminate();
        };
    }, []);

    useEffect(() => {
        if (!workerRef.current) return;

        const timer = setTimeout(() => {
            setIsCompiling(true);

            const compilerConfig = {
                ...config,
                target: targetVersion
            };

            workerRef.current.postMessage({
                code: inputCode,
                config: compilerConfig
            });
        }, 500); // 500ms debounce

        return () => clearTimeout(timer);
    }, [inputCode, config, targetVersion]);
}
