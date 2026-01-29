import { clsx } from 'clsx';
import { PanelBottom, PanelLeft } from 'lucide-react';
import { useState } from 'react';
import Sidebar from './components/Config/Sidebar';
import LogPanel from './components/Console/LogPanel';
import InputPane from './components/Editor/InputPane';
import OutputPane from './components/Editor/OutputPane';
import { useCompiler } from './hooks/useCompiler';

function App() {
  // Initialize compiler hook
  useCompiler();

  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [consoleOpen, setConsoleOpen] = useState(true);

  return (
    <div className="bg-black text-gray-300 h-screen w-screen flex flex-col overflow-hidden">
      {/* Header */}
      <header className="h-12 bg-gray-900 border-b border-gray-700 flex items-center px-4 justify-between shrink-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded flex items-center justify-center text-white font-bold">RC</div>
          <h1 className="font-bold text-gray-100">React Compiler Playground</h1>
          <span className="text-xs bg-gray-800 px-2 py-0.5 rounded text-blue-200 border border-blue-900/50">Canary</span>
        </div>

        <div className="flex items-center gap-2">

          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className={clsx("p-2 rounded transition-colors", sidebarOpen ? "bg-gray-800 text-blue-400" : "hover:bg-gray-800 text-gray-400")}
            title="Toggle Sidebar"
          >
            <PanelLeft className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar */}
        <div className={clsx(
          "border-r border-gray-700 transition-all duration-300 ease-in-out bg-gray-900",
          sidebarOpen ? "w-80 translate-x-0" : "w-0 -translate-x-full opacity-0 overflow-hidden border-none"
        )}>
          <Sidebar />
        </div>

        {/* Editors & Console */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* Split Pane Area */}
          <div className="flex-1 flex min-h-0">
            <div className="flex-1 border-r border-gray-700">
              <InputPane />
            </div>
            <div className="flex-1">
              <OutputPane />
            </div>
          </div>

          {/* Bottom Console */}
          <div className={clsx(
            "border-t border-gray-700 transition-all duration-300 ease-in-out bg-[#1e1e1e]",
            consoleOpen ? "h-48" : "h-8"
          )}>
            {consoleOpen ? (
              <div className="h-full relative group">
                <button
                  onClick={() => setConsoleOpen(false)}
                  className="absolute top-2 right-2 p-1 hover:bg-white/10 rounded z-10 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <PanelBottom className="w-3 h-3 text-gray-400" />
                </button>
                <LogPanel />
              </div>
            ) : (
              <div
                className="h-full flex items-center px-4 cursor-pointer hover:bg-gray-800"
                onClick={() => setConsoleOpen(true)}
              >
                <PanelBottom className="w-4 h-4 mr-2 text-gray-500" />
                <span className="text-xs text-gray-400 font-mono">Console Output...</span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
