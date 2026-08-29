import React, { useState } from 'react';
import { Terminal, ChevronDown, ChevronUp, Copy, Check } from 'lucide-react';
import { Card } from '../ui/Card';

export interface RawTerminalOutputProps {
  rawOutput?: string;
}

export const RawTerminalOutput: React.FC<RawTerminalOutputProps> = ({ rawOutput }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!rawOutput) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(rawOutput);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Card className="p-0 border border-border/80 overflow-hidden">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-5 py-3.5 flex items-center justify-between bg-bg-surface2/50 hover:bg-bg-surface2 transition-colors text-left"
      >
        <div className="flex items-center gap-2.5">
          <Terminal className="w-4 h-4 text-primary" />
          <span className="font-mono text-xs font-semibold text-text-primary">
            C++ Engine Console Log (stdout)
          </span>
        </div>
        <div className="flex items-center gap-2 text-text-muted">
          <span className="text-[11px] font-mono">
            {isOpen ? 'Collapse' : 'Expand stdout'}
          </span>
          {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </button>

      {isOpen && (
        <div className="relative border-t border-border/60 bg-black/80 p-4">
          <button
            onClick={handleCopy}
            className="absolute right-4 top-4 p-1.5 rounded bg-bg-surface border border-border text-text-muted hover:text-text-primary text-xs flex items-center gap-1 font-mono transition-colors"
            title="Copy logs"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-success" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>

          <pre className="text-[11px] font-mono text-text-secondary overflow-x-auto whitespace-pre leading-relaxed pr-16 max-h-[350px] scrollbar-thin">
            {rawOutput}
          </pre>
        </div>
      )}
    </Card>
  );
};
