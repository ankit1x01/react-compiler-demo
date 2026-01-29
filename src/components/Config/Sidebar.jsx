import * as Babel from '@babel/standalone';
import { Info, Settings } from 'lucide-react';
import usePlaygroundStore from '../../store/usePlaygroundStore';

export default function Sidebar() {
    const { config, updateConfig, targetVersion, setTargetVersion } = usePlaygroundStore();

    const handleModeChange = (e) => {
        updateConfig({ compilationMode: e.target.value });
    };

    const handleTargetChange = (e) => {
        setTargetVersion(e.target.value);
    };

    const handlePanicChange = (e) => {
        updateConfig({ panicThreshold: e.target.value });
    };

    return (
        <div className="w-80 bg-gray-900 border-r border-gray-700 flex flex-col h-full text-sm text-gray-300">
            <div className="p-4 border-b border-gray-700 flex items-center gap-2">
                <Settings className="w-4 h-4 text-blue-400" />
                <h2 className="font-bold text-gray-100">Compiler Settings</h2>
            </div>

            <div className="p-4 space-y-6 overflow-y-auto flex-1">
                {/* Core Settings */}
                <div className="space-y-3">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Core</label>

                    <div className="space-y-1">
                        <div className="flex items-center justify-between">
                            <label>Compilation Mode</label>
                            <Info className="w-3 h-3 text-gray-600 cursor-help" title="Infer: Auto-compile. Annotation: Only 'use memo'." />
                        </div>
                        <select
                            value={config.compilationMode}
                            onChange={handleModeChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1.5 focus:ring-1 focus:ring-blue-500 text-gray-200 outline-none"
                        >
                            <option value="infer">infer (Default)</option>
                            <option value="annotation">annotation</option>
                            <option value="syntax">syntax (Flow)</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label>React Target</label>
                        <select
                            value={targetVersion}
                            onChange={handleTargetChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1.5 focus:ring-1 focus:ring-blue-500 text-gray-200 outline-none"
                        >
                            <option value="19">React 19 (Native)</option>
                            <option value="18">React 18 (Polyfill)</option>
                            <option value="17">React 17 (Polyfill)</option>
                        </select>
                    </div>

                    <div className="space-y-1">
                        <label>Panic Threshold</label>
                        <select
                            value={config.panicThreshold}
                            onChange={handlePanicChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1.5 focus:ring-1 focus:ring-blue-500 text-gray-200 outline-none"
                        >
                            <option value="none">none</option>
                            <option value="all_errors">all_errors</option>
                        </select>
                    </div>
                </div>

                {/* Feature Flags (Gating) */}
                <div className="space-y-3 pt-4 border-t border-gray-800">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider">Gating</label>

                    <div className="flex items-center gap-2">
                        <input
                            type="checkbox"
                            id="gating-enabled"
                            checked={!!config.gating}
                            onChange={(e) => {
                                if (e.target.checked) {
                                    updateConfig({ gating: { source: './feature-flags', importSpecifierName: 'isCompilerEnabled' } });
                                } else {
                                    updateConfig({ gating: null });
                                }
                            }}
                            className="rounded bg-gray-800 border-gray-700 text-blue-500 focus:ring-offset-gray-900"
                        />
                        <label htmlFor="gating-enabled" className="text-gray-300 select-none">Enable Gating</label>
                    </div>

                    {config.gating && (
                        <div className="space-y-2 pl-6 animate-in fade-in slide-in-from-top-1 duration-200">
                            <div>
                                <span className="text-xs text-gray-500">Source Module</span>
                                <input
                                    type="text"
                                    value={config.gating.source}
                                    onChange={(e) => updateConfig({ gating: { ...config.gating, source: e.target.value } })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs"
                                />
                            </div>
                            <div>
                                <span className="text-xs text-gray-500">Import Specifier</span>
                                <input
                                    type="text"
                                    value={config.gating.importSpecifierName}
                                    onChange={(e) => updateConfig({ gating: { ...config.gating, importSpecifierName: e.target.value } })}
                                    className="w-full bg-gray-800 border border-gray-700 rounded px-2 py-1 text-xs"
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>

            <div className="p-4 border-t border-gray-800 text-xs text-gray-600 text-center">
                Running Babel {Babel.version || 'Standalone'}
            </div>
        </div>
    );
}
