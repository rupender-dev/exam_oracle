import TopicChart from "./components/TopicChart";
import React, { useState, useEffect, Suspense } from 'react';
import { AppState, UploadedFile } from './types';
import { InputSection } from './components/InputSection';
import { analyzePapers } from './services/geminiService';
import { BrainCircuit, Sparkles, Loader2 } from 'lucide-react';
import { Analytics } from '@vercel/analytics/react';

// Lazy load ResultDisplay to reduce initial bundle size
// This component contains heavy markdown libraries
const ResultDisplay = React.lazy(() => import('./components/ResultDisplay').then(module => ({ default: module.ResultDisplay })));

const LOADING_STEPS = [
  "Reading your PDF documents...",
  "Extracting text and structure...",
  "Identifying recurring question patterns...",
  "Checking for high-probability topics...",
  "Consulting the Oracle...",
  "Drafting your secret revision cheat sheet..."
];

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [textInput, setTextInput] = useState<string>('');
  const [customInstructions, setCustomInstructions] = useState<string>('');
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [result, setResult] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  
  // Loading state management
  const [loadingStepIndex, setLoadingStepIndex] = useState(0);

  useEffect(() => {
    let interval: any;
    if (appState === AppState.ANALYZING) {
      setLoadingStepIndex(0);
      interval = setInterval(() => {
        setLoadingStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
      }, 3000); // Change text every 3 seconds
    }
    return () => clearInterval(interval);
  }, [appState]);

  const handleAnalyze = async () => {
    setAppState(AppState.ANALYZING);
    setError(null);
    try {
      const analysis = await analyzePapers(textInput, files, customInstructions);
      setResult(analysis);
      setAppState(AppState.SUCCESS);
    } catch (err: any) {
      console.error(err);
      let errorMessage = "Failed to consult the Oracle. Please check your inputs or try again.";
      
      if (err.message === "INVALID_API_KEY") {
        errorMessage = "INVALID_API_KEY";
      } else if (err instanceof Error) {
        errorMessage = err.message;
      } else if (typeof err === 'string') {
        errorMessage = err;
      }
      
      setError(errorMessage);
      setAppState(AppState.ERROR);
    }
  };

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setResult('');
    setTextInput('');
    setFiles([]);
    setCustomInstructions('');
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 flex flex-col print:bg-white print:text-black">
      
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none print:hidden">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[120px] animate-pulse" style={{animationDuration: '8s'}} />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-900/10 rounded-full blur-[120px] animate-pulse" style={{animationDuration: '10s'}} />
        <div className="absolute top-[40%] left-[50%] transform -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-blue-900/5 rounded-full blur-[100px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/5 bg-slate-950/80 backdrop-blur-md sticky top-0 print:hidden">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={handleReset}>
             <div className="bg-gradient-to-br from-indigo-600 to-purple-600 p-2 rounded-lg shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-shadow">
                <BrainCircuit className="w-5 h-5 text-white" />
             </div>
             <span className="font-bold text-xl tracking-tight text-white group-hover:text-indigo-300 transition-colors">Exam<span className="text-indigo-500">Oracle</span></span>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-slate-400">
            <span className="flex items-center gap-1"><Sparkles className="w-3 h-3 text-yellow-500" /> AI Powered</span>
            <span className="px-2 py-1 bg-slate-800 rounded border border-slate-700 text-xs">v2.0</span>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex flex-col items-center justify-center p-4 md:p-8 print:p-0 print:block">
        
        {appState === AppState.IDLE && (
          <InputSection 
            textInput={textInput}
            setTextInput={setTextInput}
            files={files}
            setFiles={setFiles}
            customInstructions={customInstructions}
            setCustomInstructions={setCustomInstructions}
            onAnalyze={handleAnalyze}
            isLoading={false}
          />
        )}

        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center py-20 animate-fade-in text-center max-w-xl mx-auto">
            <div className="relative mb-12">
              <div className="absolute inset-0 bg-indigo-500/20 blur-xl rounded-full"></div>
              <div className="w-24 h-24 rounded-full border-4 border-slate-800 border-t-indigo-500 border-r-purple-500 animate-spin relative z-10"></div>
              <div className="absolute inset-0 flex items-center justify-center z-10">
                 <BrainCircuit className="w-10 h-10 text-white animate-pulse" />
              </div>
            </div>
            
            <h3 className="text-3xl font-bold text-white mb-4 tracking-tight">
              Analyzing Paper Patterns
            </h3>
            
            {/* Dynamic Loading Step Text */}
            <div className="h-8">
               <p className="text-indigo-300 text-lg animate-fade-in-up key={loadingStepIndex}">
                 {LOADING_STEPS[loadingStepIndex]}
               </p>
            </div>
            
            <p className="text-slate-500 mt-8 text-sm max-w-sm">
              This usually takes 15-30 seconds depending on the complexity of your PDFs.
            </p>
          </div>
        )}

        {/* {appState === AppState.SUCCESS && (
          <Suspense fallback={
             <div className="flex flex-col items-center justify-center py-20">
               <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
               <p className="text-slate-400">Rendering Report...</p>
             </div>
          }>
             <ResultDisplay result={result} onReset={handleReset} />
          </Suspense> 
        )} */}

        {appState === AppState.SUCCESS && (
  <>
    <Suspense fallback={
       <div className="flex flex-col items-center justify-center py-20">
         <Loader2 className="w-10 h-10 text-indigo-500 animate-spin mb-4" />
         <p className="text-slate-400">Rendering Report...</p>
       </div>
    }>
       <ResultDisplay result={result} onReset={handleReset} />
    </Suspense>

    {/* Topic Frequency Graph */}
    {/*<div className="mt-10 w-full max-w-3xl">
      <TopicChart />
    </div> */}

  </>
)} 

        {appState === AppState.ERROR && (
           <div className="text-center max-w-lg w-full bg-slate-900/80 border border-red-500/30 p-10 rounded-3xl backdrop-blur-xl shadow-2xl animate-fade-in-up">
             <div className="w-16 h-16 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="text-3xl">🚨</span>
             </div>
             <h3 className="text-2xl font-bold text-white mb-2">Prediction Failed</h3>
             
             {error === "INVALID_API_KEY" ? (
               <div className="text-left bg-black/40 p-6 rounded-xl my-6 text-sm font-mono text-red-200 border border-red-500/20">
                  <p className="font-bold mb-3 text-red-100 uppercase tracking-wider">Error 401: Invalid API Key</p>
                  <ul className="space-y-2 list-disc list-inside">
                    <li>Check your <strong>.env</strong> file in the project root.</li>
                    <li>Ensure it matches: <code>API_KEY=gsk_...</code></li>
                    <li>Restart the terminal if you just changed the file.</li>
                  </ul>
               </div>
             ) : (
               <p className="text-slate-300 mb-8 leading-relaxed">{error || "The Oracle was clouded by an unknown error. Please verify your inputs and try again."}</p>
             )}

             <button 
               onClick={() => setAppState(AppState.IDLE)}
               className="px-8 py-3 bg-red-600 text-white rounded-xl hover:bg-red-500 transition-all font-semibold shadow-lg shadow-red-500/20"
             >
               Try Again
             </button>
           </div> 
           
        )}
      </main>

      {/* Footer */}
      <footer className="relative z-10 py-8 text-center text-slate-600 text-sm print:hidden border-t border-white/5 bg-slate-950">
        <p>&copy; {new Date().getFullYear()} ExamOracle. Made by Rupender</p>
      </footer>

      {/* Analytics */}
      <Analytics />
    </div>
  );
};

export default App;
