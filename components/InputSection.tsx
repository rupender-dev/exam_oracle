import React, { useRef, useState } from 'react';
import { Upload, X, FileText, Sparkles, BookOpen, ChevronRight } from 'lucide-react';
import { UploadedFile } from '../types';
import { Button } from './Button';

interface InputSectionProps {
  textInput: string;
  setTextInput: (text: string) => void;
  files: UploadedFile[];
  setFiles: React.Dispatch<React.SetStateAction<UploadedFile[]>>;
  customInstructions: string;
  setCustomInstructions: (text: string) => void;
  onAnalyze: () => void;
  isLoading: boolean;
}

export const InputSection: React.FC<InputSectionProps> = ({
  textInput,
  setTextInput,
  files,
  setFiles,
  customInstructions,
  setCustomInstructions,
  onAnalyze,
  isLoading
}) => {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const processFiles = async (fileList: FileList) => {
    const newFiles: UploadedFile[] = [];
    
    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];
      if (file.type === 'application/pdf') {
        try {
          const base64 = await convertToBase64(file);
          const cleanBase64 = base64.split(',')[1];
          newFiles.push({
            id: Math.random().toString(36).substring(7),
            data: cleanBase64,
            mimeType: file.type,
            name: file.name
          });
        } catch (err) {
          console.error("Error processing file", file.name, err);
        }
      }
    }
    
    if (newFiles.length > 0) {
      setFiles(prev => [...prev, ...newFiles]);
    }
  };

  const handleFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      await processFiles(e.target.files);
    }
    if (fileInputRef.current) {
        fileInputRef.current.value = '';
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      await processFiles(e.dataTransfer.files);
    }
  };

  const convertToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = error => reject(error);
    });
  };

  const removeFile = (id: string) => {
    setFiles(prev => prev.filter(f => f.id !== id));
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-10 animate-fade-in-up pb-20">
      
      {/* Hero Section */}
      <div className="text-center space-y-6 pt-8 pb-4">
        <div className="inline-flex items-center justify-center px-4 py-1.5 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-sm font-medium mb-4 shadow-[0_0_15px_rgba(99,102,241,0.3)]">
           <Sparkles className="w-4 h-4 mr-2 text-indigo-400" />
           The Ultimate Last-Minute Revision Tool
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight drop-shadow-2xl">
          Hack Your <br className="md:hidden" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 animate-gradient-x">
            Exam Strategy
          </span>
        </h1>
        <p className="text-slate-400 text-lg md:text-xl max-w-xl mx-auto leading-relaxed">
          Upload your past year PDFs. The Oracle analyzes patterns, 
          predicts questions, and builds your cheat sheet instantly.
        </p>
      </div>

      {/* Main Form Stack */}
      <div className="space-y-6 bg-slate-900/50 p-6 md:p-8 rounded-3xl border border-white/5 backdrop-blur-sm shadow-2xl relative overflow-hidden">
        
        {/* Decorative background blur */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

        {/* 1. Upload Section */}
        <div className="space-y-3 relative z-10">
          <div className="flex items-center justify-between px-1">
             <label className="text-slate-200 font-bold flex items-center gap-2 text-lg">
               <Upload className="w-5 h-5 text-indigo-400" />
               Upload Papers
             </label>
             <span className="text-xs font-mono bg-slate-800 text-slate-400 px-2 py-1 rounded border border-slate-700">PDF Only</span>
          </div>
          
          <div className="relative group">
            {/* Glowing Border Effect */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl opacity-20 group-hover:opacity-60 transition duration-500 blur ${isDragging ? 'opacity-100' : ''}`}></div>
            
            <div 
              onClick={() => fileInputRef.current?.click()}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`relative h-48 bg-slate-950 rounded-2xl flex flex-col items-center justify-center cursor-pointer transition-all duration-300 border border-slate-800 ${
                isDragging ? 'scale-[0.99] bg-slate-900 border-indigo-500/50' : 'hover:bg-slate-900 hover:border-slate-700'
              }`}
            >
              <input 
                type="file" 
                multiple 
                accept=".pdf" 
                className="hidden" 
                ref={fileInputRef}
                onChange={handleFileSelect}
              />
              
              <div className={`w-16 h-16 mb-4 rounded-2xl bg-slate-900 flex items-center justify-center border border-slate-800 shadow-inner group-hover:scale-110 transition-transform duration-300 ${isDragging ? 'scale-110 border-indigo-500' : ''}`}>
                 <Upload className={`w-8 h-8 ${isDragging ? 'text-indigo-400' : 'text-slate-400 group-hover:text-indigo-400'}`} />
              </div>
              
              <h3 className="text-lg font-medium text-white mb-1">
                {isDragging ? 'Drop it like it\'s hot' : 'Click to Upload or Drag PDFs'}
              </h3>
              <p className="text-slate-500 text-sm">
                Supported: PDF (Max 10MB)
              </p>
            </div>
          </div>

          {/* File List */}
          {files.length > 0 && (
             <div className="space-y-2 animate-fade-in pt-2">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center justify-between p-3 bg-slate-800/80 border border-slate-700/50 rounded-xl group hover:border-indigo-500/30 transition-all shadow-sm">
                     <div className="flex items-center gap-3 overflow-hidden">
                        <div className="bg-gradient-to-br from-red-500/10 to-pink-500/10 p-2 rounded-lg text-red-400 border border-red-500/10">
                           <FileText className="w-5 h-5" />
                        </div>
                        <span className="text-sm text-slate-300 truncate font-medium">{file.name}</span>
                     </div>
                     <button onClick={() => removeFile(file.id)} className="text-slate-500 hover:text-red-400 p-2 hover:bg-red-500/10 rounded-lg transition-colors">
                        <X className="w-4 h-4" />
                     </button>
                  </div>
                ))}
             </div>
          )}
        </div>

        <div className="flex items-center gap-4 py-2">
           <div className="h-px bg-slate-800 flex-1"></div>
           <span className="text-slate-600 text-sm font-medium">AND / OR</span>
           <div className="h-px bg-slate-800 flex-1"></div>
        </div>

        {/* 2. Text Input Section */}
        <div className="space-y-3 relative z-10">
           <label className="text-slate-200 font-bold flex items-center gap-2 text-lg">
             <BookOpen className="w-5 h-5 text-indigo-400" />
             Questions & Notes
           </label>
           <textarea
             value={textInput}
             onChange={(e) => setTextInput(e.target.value)}
             placeholder="Paste questions you're confused about, messy class notes, or specific topics you want to focus on..."
             className="w-full h-32 bg-slate-950 border border-slate-800 rounded-2xl p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none resize-none placeholder-slate-600 transition-all shadow-inner text-base"
           />
        </div>

        {/* 3. Instructions (Collapsible/Optional feel) */}
        <div className="space-y-3 relative z-10">
           <label className="text-slate-400 text-sm font-medium px-1 ml-1">
             Extra Instructions (Optional)
           </label>
           <input
             type="text"
             value={customInstructions}
             onChange={(e) => setCustomInstructions(e.target.value)}
             placeholder="e.g. 'Explain like I'm 5', 'Focus on calculus', 'Only 5 mark questions'..."
             className="w-full bg-slate-950 border border-slate-800 rounded-xl p-4 text-slate-200 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500 outline-none transition-all shadow-inner text-sm"
           />
        </div>

        {/* Action Button */}
        <div className="pt-4 relative z-10">
           <Button 
             onClick={onAnalyze} 
             isLoading={isLoading}
             disabled={!textInput.trim() && files.length === 0}
             className="w-full text-lg h-16 shadow-2xl shadow-indigo-500/20"
           >
             {isLoading ? 'Consulting the Oracle...' : (
                <>
                   Generate Prediction <ChevronRight className="w-5 h-5 ml-1 opacity-60" />
                </>
             )}
           </Button>
        </div>

      </div>
    </div>
  );
};