import React, { useState } from 'react';
import { X, Copy, Download, Code } from 'lucide-react';
import {
  generateOpenQASM,
<<<<<<< HEAD
  exportCircuitJSON,
  downloadFile,
=======
  generateQiskit,
  exportCircuitJSON,
  downloadFile,
  downloadSvgAsPng,
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
  copyToClipboard,
  generateCircuitSVG,
} from '../services/exportService';

export default function ExportDialog({ isOpen, onClose, circuitName, numQubits, gates }) {
  const [exportFormat, setExportFormat] = useState('qasm');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleExport = () => {
    let content = '';
    let filename = `circuit-${Date.now()}`;

    switch (exportFormat) {
      case 'qasm':
        content = generateOpenQASM(numQubits, gates);
        filename += '.qasm';
        break;
<<<<<<< HEAD
=======
      case 'qiskit':
        content = generateQiskit(numQubits, gates);
        filename += '.py';
        break;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      case 'json':
        content = exportCircuitJSON(circuitName, numQubits, gates);
        filename += '.json';
        break;
      case 'svg':
        content = generateCircuitSVG(numQubits, gates);
        filename += '.svg';
        break;
<<<<<<< HEAD
=======
      case 'png':
        content = generateCircuitSVG(numQubits, gates);
        downloadSvgAsPng(content, `${filename}.png`);
        return;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      default:
        return;
    }

    downloadFile(
      content,
      filename,
      exportFormat === 'json' ? 'application/json' : 'text/plain'
    );
  };

  const handleCopy = async () => {
    let content = '';

    switch (exportFormat) {
      case 'qasm':
        content = generateOpenQASM(numQubits, gates);
        break;
<<<<<<< HEAD
=======
      case 'qiskit':
        content = generateQiskit(numQubits, gates);
        break;
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      case 'json':
        content = exportCircuitJSON(circuitName, numQubits, gates);
        break;
      default:
        return;
    }

    const success = await copyToClipboard(content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const getPreview = () => {
    switch (exportFormat) {
      case 'qasm':
        return generateOpenQASM(numQubits, gates);
<<<<<<< HEAD
=======
      case 'qiskit':
        return generateQiskit(numQubits, gates);
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
      case 'json':
        return exportCircuitJSON(circuitName, numQubits, gates);
      default:
        return '';
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-100 border border-dark-300 rounded-lg w-full max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-dark-200 px-6 py-4 border-b border-dark-300 flex items-center justify-between">
          <h2 className="text-xl font-bold text-quantum-primary">Export Circuit</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-dark-300 rounded transition"
          >
            <X size={22} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6 space-y-4">
          {/* Format selection */}
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Export Format
            </label>
<<<<<<< HEAD
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'qasm', label: 'OpenQASM', icon: Code },
                { id: 'json', label: 'JSON', icon: Code },
                { id: 'svg', label: 'SVG Image', icon: Code },
=======
            <div className="grid grid-cols-2 md:grid-cols-5 gap-2">
              {[
                { id: 'qasm', label: 'OpenQASM', icon: Code },
                { id: 'qiskit', label: 'Qiskit', icon: Code },
                { id: 'json', label: 'JSON', icon: Code },
                { id: 'svg', label: 'SVG Image', icon: Code },
                { id: 'png', label: 'PNG Image', icon: Code },
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
              ].map((fmt) => (
                <button
                  key={fmt.id}
                  onClick={() => setExportFormat(fmt.id)}
                  className={`p-3 rounded border transition ${
                    exportFormat === fmt.id
                      ? 'bg-quantum-primary/20 border-quantum-primary text-quantum-primary'
                      : 'bg-dark-200 border-dark-300 text-gray-300 hover:border-dark-400'
                  }`}
                >
                  <fmt.icon size={18} className="mb-1 mx-auto" />
                  <div className="text-xs font-semibold">{fmt.label}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
<<<<<<< HEAD
          {(exportFormat === 'qasm' || exportFormat === 'json') && (
=======
          {(exportFormat === 'qasm' || exportFormat === 'qiskit' || exportFormat === 'json') && (
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Preview
              </label>
              <pre className="bg-dark-300 border border-dark-400 rounded p-3 text-xs text-gray-300 overflow-auto max-h-48 font-mono">
                {getPreview()}
              </pre>
            </div>
          )}

<<<<<<< HEAD
          {exportFormat === 'svg' && (
=======
          {(exportFormat === 'svg' || exportFormat === 'png') && (
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            <div>
              <label className="block text-sm font-semibold text-white mb-2">
                Circuit Diagram
              </label>
              <div className="bg-dark-300 border border-dark-400 rounded p-3 max-h-48 overflow-auto">
<<<<<<< HEAD
                <svg
=======
                <div
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
                  dangerouslySetInnerHTML={{
                    __html: generateCircuitSVG(numQubits, gates, 600, 200),
                  }}
                  style={{ width: '100%', height: 'auto' }}
                />
              </div>
            </div>
          )}

          {/* Info */}
          <div className="bg-dark-200 rounded p-3 text-xs text-gray-400">
            <p>
              Circuit: <span className="text-quantum-primary">{circuitName || 'Unnamed'}</span>
            </p>
            <p>Qubits: {numQubits} | Gates: {gates.length}</p>
          </div>
        </div>

        {/* Actions */}
        <div className="bg-dark-200 px-6 py-4 border-t border-dark-300 flex gap-2 justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-dark-300 hover:bg-dark-400 text-gray-300 rounded transition"
          >
            Cancel
          </button>

<<<<<<< HEAD
          {exportFormat !== 'svg' && (
=======
          {exportFormat !== 'svg' && exportFormat !== 'png' && (
>>>>>>> 8c788969a51d9d1741546190809ff62f0fec3758
            <button
              onClick={handleCopy}
              className="flex items-center gap-2 px-4 py-2 bg-dark-300 hover:bg-dark-400 text-gray-300 rounded transition"
            >
              <Copy size={16} />
              {copied ? 'Copied!' : 'Copy'}
            </button>
          )}

          <button
            onClick={handleExport}
            className="flex items-center gap-2 px-4 py-2 bg-quantum-primary text-dark-300 font-semibold rounded hover:opacity-90 transition"
          >
            <Download size={16} />
            Download
          </button>
        </div>
      </div>
    </div>
  );
}
