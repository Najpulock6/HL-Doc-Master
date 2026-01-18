import React, { useRef, useState } from 'react';
import { UploadCloud, File as FileIcon, X, HardDrive } from 'lucide-react';
import { clsx } from 'clsx';
import { FileData } from '../types';
import { fileToBase64 } from '../utils/fileHelpers';

interface FileUploaderProps {
  onFileSelected: (fileData: FileData) => void;
  disabled?: boolean;
}

const MAX_SIZE_MB = 50;
const MAX_SIZE_BYTES = MAX_SIZE_MB * 1024 * 1024;

const FileUploader: React.FC<FileUploaderProps> = ({ onFileSelected, disabled }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    if (!disabled) setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const validateAndProcessFile = async (file: File) => {
    setError(null);
    
    if (file.size > MAX_SIZE_BYTES) {
      setError(`File size exceeds ${MAX_SIZE_MB}MB limit.`);
      return;
    }

    const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/webp'];
    if (!validTypes.includes(file.type)) {
      setError("Please upload a PDF or Image file.");
      return;
    }

    try {
      const base64 = await fileToBase64(file);
      onFileSelected({ file, base64 });
    } catch (err) {
      setError("Failed to read file.");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (disabled) return;

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      validateAndProcessFile(e.dataTransfer.files[0]);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      validateAndProcessFile(e.target.files[0]);
    }
  };

  const handleGoogleDrivePick = () => {
    if (disabled) return;
    // Simulate Google Picker interaction
    // In a real app, this would use window.google.picker
    const confirmPick = window.confirm("In a production environment, this would open the Google Drive Picker. \n\nClick OK to simulate selecting a sample PDF file.");
    if (confirmPick) {
       // Create a dummy file for demonstration
       const dummyContent = "Sample PDF Content";
       const blob = new Blob([dummyContent], { type: 'application/pdf' });
       const file = new File([blob], "google_drive_sample.pdf", { type: 'application/pdf' });
       validateAndProcessFile(file);
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
        className={clsx(
          "relative group border-2 border-dashed rounded-2xl p-10 transition-all duration-300 flex flex-col items-center justify-center cursor-pointer overflow-hidden",
          isDragging 
            ? "border-brand-500 bg-brand-50/50 dark:bg-brand-900/20 scale-[1.02]" 
            : "border-slate-300 dark:border-slate-700 hover:border-brand-400 dark:hover:border-brand-600 bg-white dark:bg-slate-800",
          disabled && "opacity-50 cursor-not-allowed hover:border-slate-300"
        )}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={handleInputChange}
          className="hidden"
          accept=".pdf,.png,.jpg,.jpeg,.webp"
          disabled={disabled}
        />

        <div className="bg-brand-100 dark:bg-slate-700 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform duration-300">
          <UploadCloud className="w-8 h-8 text-brand-600 dark:text-brand-400" />
        </div>

        <h3 className="text-xl font-semibold text-slate-800 dark:text-white mb-2">
          Drag & Drop your file here
        </h3>
        <p className="text-slate-500 dark:text-slate-400 text-center max-w-sm mb-6">
          Support for PDF, PNG, JPG (Max 50MB).<br/>
          We use AI to preserve layout.
        </p>

        <div className="flex items-center space-x-3 w-full max-w-xs">
           <div className="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
           <span className="text-xs font-bold text-slate-400 uppercase">OR</span>
           <div className="h-px bg-slate-200 dark:bg-slate-700 flex-1"></div>
        </div>

        <button
          onClick={(e) => {
            e.stopPropagation();
            handleGoogleDrivePick();
          }}
          type="button"
          disabled={disabled}
          className="mt-6 flex items-center space-x-2 px-5 py-2.5 bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg shadow-sm hover:bg-slate-50 dark:hover:bg-slate-600 transition-colors z-10"
        >
          <HardDrive className="w-4 h-4 text-slate-600 dark:text-slate-300" />
          <span className="text-sm font-medium text-slate-700 dark:text-slate-200">Select from Google Drive</span>
        </button>
      </div>

      {error && (
        <div className="mt-4 p-3 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg flex items-center text-red-700 dark:text-red-300 text-sm">
          <X className="w-4 h-4 mr-2" />
          {error}
        </div>
      )}
    </div>
  );
};

export default FileUploader;