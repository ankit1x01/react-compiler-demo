import { create } from 'zustand';

const usePlaygroundStore = create((set) => ({
    inputCode: `// Try React Compiler!
function Component(props) {
  const { data } = props;
  return (
    <div>
      {data.map(item => (
        <div key={item.id}>{item.name}</div>
      ))}
    </div>
  );
}
`,
    outputCode: '',
    logs: [],
    isCompiling: false,
    compilationDuration: 0,
    error: null,

    // Compiler Config
    config: {
        compilationMode: 'infer', // 'infer' | 'annotation' | 'syntax'
        panicThreshold: 'none',   // 'none' | 'all_errors'
        environment: {
            validateMemoization: false,
            enablePreserveExistingMemoizationGuarantees: false,
        },
        gating: null, // { source: string, importSpecifierName: string } | null
        // We handle 'target' slightly differently in the UI but pass relevant config to compiler
        // Note: 'target' option in compiler might be specific versions
    },

    // UI State for Target (17, 18, 19)
    targetVersion: '19',
    libraryMode: false,

    setInputCode: (code) => set({ inputCode: code }),
    setOutputCode: (code) => set({ outputCode: code }),
    setLogs: (logs) => set({ logs }),
    setIsCompiling: (isCompiling) => set({ isCompiling }),
    setCompilationDuration: (duration) => set({ compilationDuration: duration }),
    setError: (error) => set({ error }),

    updateConfig: (newConfig) => set((state) => ({
        config: { ...state.config, ...newConfig }
    })),

    setTargetVersion: (version) => set({ targetVersion: version }),
    setLibraryMode: (mode) => set({ libraryMode: mode }),
}));

export default usePlaygroundStore;
