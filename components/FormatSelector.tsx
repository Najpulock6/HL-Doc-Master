import React from 'react';
import { ConversionFormat } from '../types';
import { FileType } from 'lucide-react';

interface FormatSelectorProps {
  selectedFormat: ConversionFormat;
  onFormatChange: (format: ConversionFormat) => void;
  disabled?: boolean;
}

const FormatSelector: React.FC<FormatSelectorProps> = ({ selectedFormat, onFormatChange, disabled }) => {
  return (
    <div className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-800 p-2 rounded-lg border border-slate-200 dark:border-slate-700">
      <FileType className="text-slate-500" size={20} />
      <span className="text-sm font-medium text-slate-600 dark:text-slate-300 whitespace-nowrap hidden sm:inline">Output Format:</span>
      <select
        value={selectedFormat}
        onChange={(e) => onFormatChange(e.target.value as ConversionFormat)}
        disabled={disabled}
        className="bg-transparent border-none text-sm font-semibold text-slate-900 dark:text-white focus:ring-0 cursor-pointer disabled:cursor-not-allowed disabled:opacity-50"
      >
        <option value={ConversionFormat.DOCX}>Microsoft Word (.docx)</option>
        <option value={ConversionFormat.DOC}>Legacy Word (.doc)</option>
        <option value={ConversionFormat.TXT}>Plain Text (.txt)</option>
      </select>
    </div>
  );
};

export default FormatSelector;