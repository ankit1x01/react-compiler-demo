import { clsx } from 'clsx';
import { AlertCircle, CheckCircle2, Info, Terminal } from 'lucide-react';
import { useEffect, useRef } from 'react';
import usePlaygroundStore from '../../store/usePlaygroundStore';

export default function LogPanel() {
    const { logs } = usePlaygroundStore();
    const bottomRef = useRef(null);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [logs]);

    return (
        <div className="flex flex-col h-full bg-[#1e1e1e] border-t border-gray-700 text-sm font-mono">
            <div className="flex items-center gap-2 p-2 bg-gray-900 border-b border-gray-700 text-gray-400 select-none">
                <Terminal className="w-4 h-4" />
                <span className="font-semibold uppercase tracking-wider text-xs">Console</span>
                <span className="ml-auto text-xs opacity-50">{logs.length} messages</span>
            </div>

            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {logs.length === 0 && (
                    <div className="text-gray-600 italic px-2">No logs to display...</div>
                )}
                {logs.map((log, index) => (
                    <div key={index} className={clsx("flex gap-2 items-start px-2 py-1 rounded hover:bg-white/5", {
                        'text-red-400': log.level === 'error',
                        'text-blue-400': log.level === 'info',
                        'text-yellow-400': log.level === 'warn',
                        'text-gray-300': !log.level
                    })}>
                        <div className="mt-0.5 shrink-0">
                            {log.level === 'error' && <AlertCircle className="w-3.5 h-3.5" />}
                            {log.level === 'info' && <Info className="w-3.5 h-3.5" />}
                            {log.level === 'success' && <CheckCircle2 className="w-3.5 h-3.5" />}
                        </div>
                        <div className="break-all whitespace-pre-wrap">{log.message || JSON.stringify(log)}</div>
                    </div>
                ))}
                <div ref={bottomRef} />
            </div>
        </div>
    );
}
