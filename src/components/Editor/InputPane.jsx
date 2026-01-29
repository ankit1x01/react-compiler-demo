import usePlaygroundStore from '../../store/usePlaygroundStore';
import CodeEditor from './CodeEditor';

export default function InputPane() {
    const { inputCode, setInputCode } = usePlaygroundStore();

    return (
        <div className="flex flex-col h-full">
            <div className="flex items-center justify-between p-2 bg-gray-900 border-b border-gray-700 text-xs text-gray-400">
                <span className="font-semibold uppercase tracking-wider">Input Code</span>
            </div>
            <div className="flex-1">
                <CodeEditor value={inputCode} onChange={setInputCode} />
            </div>
        </div>
    );
}
