import React, { useRef, useState } from 'react';
import { UploadCloud, FileCode, CheckCircle2, X } from 'lucide-react';
import { clsx } from 'clsx';

export interface PcapDropzoneProps {
  file: File | null;
  onFileSelect: (file: File | null) => void;
  disabled?: boolean;
}

export const PcapDropzone: React.FC<PcapDropzoneProps> = ({
  file,
  onFileSelect,
  disabled = false,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragOver(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const droppedFile = e.dataTransfer.files[0];
      validateAndSet(droppedFile);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndSet(e.target.files[0]);
    }
  };

  const validateAndSet = (selectedFile: File) => {
    const validExtensions = ['.pcap', '.pcapng', '.cap'];
    const hasValidExt = validExtensions.some((ext) =>
      selectedFile.name.toLowerCase().endsWith(ext)
    );

    if (hasValidExt) {
      onFileSelect(selectedFile);
    } else {
      alert('Please upload a valid packet capture file (.pcap, .pcapng, .cap)');
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="w-full">
      <input
        ref={inputRef}
        type="file"
        accept=".pcap,.pcapng,.cap"
        onChange={handleChange}
        className="hidden"
        disabled={disabled}
      />

      {!file ? (
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => !disabled && inputRef.current?.click()}
          className={clsx(
            'group relative border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-200',
            isDragOver
              ? 'border-primary bg-primary/5 shadow-glow'
              : 'border-border hover:border-primary/50 hover:bg-bg-surface2/50',
            disabled && 'opacity-50 cursor-not-allowed'
          )}
        >
          <div className="w-12 h-12 rounded-xl bg-bg-surface2 border border-border flex items-center justify-center text-primary mb-3 group-hover:scale-105 transition-transform duration-200 shadow-sm">
            <UploadCloud className="w-6 h-6" />
          </div>
          <p className="text-sm font-medium text-text-primary mb-1">
            Drop PCAP capture file here, or <span className="text-primary underline">browse</span>
          </p>
          <p className="text-xs text-text-muted font-mono">
            Supported: .pcap, .pcapng, .cap (Wireshark / tcpdump)
          </p>
        </div>
      ) : (
        <div className="flex items-center justify-between p-4 rounded-xl bg-bg-surface2 border border-primary/30 shadow-card">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-lg bg-primary/15 text-primary border border-primary/30 flex items-center justify-center shrink-0">
              <FileCode className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-semibold text-text-primary truncate max-w-[200px] sm:max-w-xs">
                  {file.name}
                </span>
                <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
              </div>
              <p className="text-xs text-text-muted font-mono">
                {formatFileSize(file.size)} • Ready for DPI parsing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onFileSelect(null)}
            disabled={disabled}
            className="p-1.5 rounded-lg text-text-muted hover:text-accent hover:bg-accent/10 transition-colors"
            title="Remove file"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
};
