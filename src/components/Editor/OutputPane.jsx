import { Loader2 } from 'lucide-react';
import usePlaygroundStore from '../../store/usePlaygroundStore';
import CodeEditor from './CodeEditor';

export default function OutputPane() {
    const { outputCode, isCompiling, compilationDuration, error } = usePlaygroundStore();

    return (
        <div className="flex flex-col h-full relative">
            <div className="flex items-center justify-between p-2 bg-gray-900 border-b border-gray-700 text-xs text-gray-400">
                <span className="font-semibold uppercase tracking-wider">Compiled Output</span>
                <div className="flex items-center gap-2">
                    {isCompiling && <Loader2 className="h-3 w-3 animate-spin text-blue-400" />}
                    {!isCompiling && !error && (
                        <span className="text-green-500">
                            {compilationDuration < 1 ? '< 1ms' : `${compilationDuration.toFixed(1)}ms`}
                        </span>
                    )}
                </div>
            </div>

            <div className="flex-1 relative">
                {error ? (
                    <div className="absolute inset-0 p-4 bg-red-900/20 text-red-200 font-mono text-sm whitespace-pre-wrap overflow-auto">
                        <h3 className="font-bold text-red-400 mb-2">Compilation Error</h3>
                        {error}
                    </div>
                ) : (
                    <CodeEditor value={outputCode} readOnly={true} />
                )}
            </div>
        </div>
    );
}
