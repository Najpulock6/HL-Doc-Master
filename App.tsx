import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import FileUploader from './components/FileUploader';
import StatusStepper from './components/StatusStepper';
import FormatSelector from './components/FormatSelector';
import { ConversionFormat, FileData, ProcessStatus } from './types';
import { GeminiService } from './services/geminiService';
import { downloadFile } from './utils/fileHelpers';
import { AlertCircle, Download, FileText, RefreshCw, X } from 'lucide-react';

const App: React.FC = () => {
  const [fileData, setFileData] = useState<FileData | null>(null);
  const [status, setStatus] = useState<ProcessStatus>(ProcessStatus.IDLE);
  const [outputFormat, setOutputFormat] = useState<ConversionFormat>(ConversionFormat.DOCX);
  const [convertedText, setConvertedText] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // We rely on the environment variable for the API key.
  const apiKey = process.env.API_KEY || "";

  const handleFileSelect = (data: FileData) => {
    setFileData(data);
    setStatus(ProcessStatus.IDLE); // Reset status to allow user to start manually if desired, or auto-start
    setConvertedText(null);
    setErrorMsg(null);
    startConversion(data);
  };

  const startConversion = async (data: FileData) => {
    if (!apiKey) {
      setErrorMsg("API Key not configured. Please set a valid API_KEY in the environment.");
      setStatus(ProcessStatus.ERROR);
      return;
    }

    try {
      // Step 1: Uploading (Simulation)
      setStatus(ProcessStatus.UPLOADING);
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Step 2: Analyzing with Gemini
      setStatus(ProcessStatus.ANALYZING);
      const extractedText = await GeminiService.processFile(data);
      
      // Step 3: Converting (Mocking format processing time)
      setStatus(ProcessStatus.CONVERTING);
      await new Promise(resolve => setTimeout(resolve, 1500));

      setConvertedText(extractedText);
      setStatus(ProcessStatus.COMPLETED);
    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || "An unexpected error occurred.");
      setStatus(ProcessStatus.ERROR);
    }
  };

  const handleDownload = () => {
    // Check explicitly for null, as empty string is a valid result that should still generate a file
    if (convertedText !== null && fileData) {
      downloadFile(convertedText, fileData.file.name, outputFormat);
    } else {
      console.error("Download failed: No text content or file data available.");
    }
  };

  const handleReset = () => {
    setFileData(null);
    setStatus(ProcessStatus.IDLE);
    setConvertedText(null);
    setErrorMsg(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300 flex flex-col font-sans">
      <Header />

      <main className="flex-grow container mx-auto px-4 py-8 md:py-16 flex flex-col items-center">
        
        {/* Hero Section */}
        {status === ProcessStatus.IDLE && !fileData && (
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6 leading-tight">
              Convert PDFs to Word <br className="hidden md:block"/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-500 to-blue-600">
                with 99.9% Accuracy
              </span>
            </h2>
            <p className="text-lg text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
              Powered by advanced AI to preserve your document's layout, tables, and formatting. 
              Supports multi-language recognition.
            </p>
          </div>
        )}

        {/* Status Stepper */}
        {(status !== ProcessStatus.IDLE || fileData) && (
           <StatusStepper status={status} />
        )}

        {/* Error Display */}
        {status === ProcessStatus.ERROR && (
          <div className="w-full max-w-2xl mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl flex items-start gap-3">
             <AlertCircle className="w-6 h-6 text-red-600 dark:text-red-400 flex-shrink-0 mt-0.5" />
             <div className="flex-grow">
               <h3 className="font-bold text-red-700 dark:text-red-300">Conversion Failed</h3>
               <p className="text-red-600 dark:text-red-400 text-sm mt-1">{errorMsg}</p>
             </div>
             <button onClick={handleReset} className="text-red-500 hover:text-red-700">
               <X size={20} />
             </button>
          </div>
        )}

        {/* Main Interaction Area */}
        <div className="w-full max-w-4xl mt-8">
          
          {/* Uploader (Hidden when processing or done) */}
          {!fileData && status === ProcessStatus.IDLE && (
             <FileUploader onFileSelected={handleFileSelect} />
          )}

          {/* Processing / Completed View */}
          {fileData && (
            <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-700 overflow-hidden transition-all">
              
              {/* File Info Header */}
              <div className="bg-slate-50 dark:bg-slate-900/50 p-6 border-b border-slate-100 dark:border-slate-700 flex items-center justify-between">
                 <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-red-100 dark:bg-red-900/30 flex items-center justify-center text-red-500 dark:text-red-400">
                      <FileText size={24} />
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-800 dark:text-slate-200 truncate max-w-[200px] md:max-w-md">
                        {fileData.file.name}
                      </h4>
                      <p className="text-xs text-slate-500">{(fileData.file.size / 1024 / 1024).toFixed(2)} MB</p>
                    </div>
                 </div>
                 {status !== ProcessStatus.UPLOADING && status !== ProcessStatus.ANALYZING && status !== ProcessStatus.CONVERTING && (
                    <button 
                      onClick={handleReset}
                      className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 transition-colors"
                      title="Convert another file"
                    >
                      <RefreshCw size={20} />
                    </button>
                 )}
              </div>

              {/* Action Area */}
              <div className="p-8 flex flex-col items-center justify-center min-h-[200px]">
                  
                 {status === ProcessStatus.COMPLETED ? (
                   <div className="w-full max-w-md space-y-6 text-center animate-fade-in">
                      <div className="flex justify-center mb-4">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center text-green-500">
                           <Download size={32} />
                        </div>
                      </div>
                      
                      <h3 className="text-2xl font-bold text-slate-800 dark:text-white">
                        Your file is ready!
                      </h3>
                      
                      <div className="bg-slate-50 dark:bg-slate-900/50 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                        <div className="flex flex-col md:flex-row items-center gap-4 justify-between">
                           <FormatSelector 
                              selectedFormat={outputFormat} 
                              onFormatChange={setOutputFormat} 
                           />
                           <button
                              onClick={handleDownload}
                              className="w-full md:w-auto px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-lg shadow-lg shadow-brand-500/30 transition-all transform hover:-translate-y-0.5 flex items-center justify-center space-x-2"
                           >
                              <span>Download Document</span>
                              <Download size={18} />
                           </button>
                        </div>
                      </div>
                   </div>
                 ) : (
                   <div className="flex flex-col items-center justify-center text-slate-400">
                      {status !== ProcessStatus.ERROR && (
                        <>
                          <div className="w-16 h-16 border-4 border-slate-200 dark:border-slate-700 border-t-brand-500 rounded-full animate-spin mb-6"></div>
                          <p className="text-sm tracking-wide font-medium uppercase text-slate-500 dark:text-slate-400">
                            Processing...
                          </p>
                        </>
                      )}
                      {status === ProcessStatus.ERROR && (
                        <p className="text-slate-500">Please try again with a valid file.</p>
                      )}
                   </div>
                 )}

              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-slate-400 text-sm border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900">
        <p>© 2024 HL Doc Master. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default App;