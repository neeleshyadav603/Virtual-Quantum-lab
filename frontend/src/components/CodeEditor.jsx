import React, { useState } from 'react';
import { Copy, Download } from 'lucide-react';
import { generateQiskitCode, generateOpenQASMCode } from '../services/codeGenerator';

<<<<<<< HEAD
export default function CodeEditor({ numQubits, gates, onNumQubitsChange }) {
  const [activeTab, setActiveTab] = useState('qiskit');
  const [copied, setCopied] = useState(false);

  const handleNumQubitsChange = (e) => {
    const newNum = parseInt(e.target.value);
    onNumQubitsChange(newNum);
  };

=======
export default function CodeEditor({ numQubits, gates }) {
  const [activeTab, setActiveTab] = useState('qiskit');
  const [copied, setCopied] = useState(false);

>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  const getCode = () => {
    if (activeTab === 'qiskit') {
      return generateQiskitCode(numQubits, numQubits, gates);
    } else {
      return generateOpenQASMCode(numQubits, numQubits, gates);
    }
  };

  const code = getCode();

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([code], { type: 'text/plain' });
    element.href = URL.createObjectURL(file);
    element.download = `circuit.${activeTab === 'qiskit' ? 'py' : 'qasm'}`;
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  return (
    <div className="w-80 bg-dark-100 border-l border-dark-300 rounded-lg overflow-hidden flex flex-col">
<<<<<<< HEAD
      {/* Header */}
      <div className="bg-dark-200 px-4 py-3 border-b border-dark-300">
        <h2 className="text-lg font-bold text-quantum-primary mb-3">Code Generator</h2>

        {/* Qubit Control */}
        <div className="mb-3">
          <label className="block text-xs text-gray-400 mb-1">Number of Qubits</label>
          <input
            type="number"
            value={numQubits}
            onChange={handleNumQubitsChange}
            min="1"
            max="10"
            className="w-full bg-dark-300 border border-dark-300 rounded px-2 py-1 text-white text-sm"
          />
        </div>

        {/* Tabs */}
=======
      <div className="bg-dark-200 px-4 py-3 border-b border-dark-300">
        <h2 className="text-lg font-bold text-quantum-primary mb-3">Code Generator</h2>
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('qiskit')}
            className={`flex-1 px-3 py-1 text-xs font-semibold rounded transition ${
              activeTab === 'qiskit'
                ? 'bg-quantum-secondary text-white'
                : 'bg-dark-300 text-gray-400 hover:text-white'
            }`}
          >
            Qiskit
          </button>
          <button
            onClick={() => setActiveTab('openqasm')}
            className={`flex-1 px-3 py-1 text-xs font-semibold rounded transition ${
              activeTab === 'openqasm'
                ? 'bg-quantum-secondary text-white'
                : 'bg-dark-300 text-gray-400 hover:text-white'
            }`}
          >
            OpenQASM
          </button>
        </div>
      </div>

<<<<<<< HEAD
      {/* Code Display */}
=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <div className="flex-1 overflow-auto p-4">
        <pre className="font-mono text-xs text-gray-300 bg-dark-200 p-3 rounded border border-dark-300 overflow-x-auto">
          {code}
        </pre>
      </div>

<<<<<<< HEAD
      {/* Footer Buttons */}
=======
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      <div className="bg-dark-200 border-t border-dark-300 p-3 flex gap-2">
        <button
          onClick={handleCopy}
          className="flex-1 flex items-center justify-center gap-2 bg-quantum-primary text-dark-300 font-semibold py-2 rounded hover:opacity-80 transition text-sm"
        >
          <Copy size={16} />
          {copied ? 'Copied!' : 'Copy'}
        </button>
        <button
          onClick={handleDownload}
          className="flex-1 flex items-center justify-center gap-2 bg-quantum-secondary text-white font-semibold py-2 rounded hover:opacity-80 transition text-sm"
        >
          <Download size={16} />
          Download
        </button>
      </div>
    </div>
  );
}
