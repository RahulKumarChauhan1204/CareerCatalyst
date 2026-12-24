import { useState } from 'react';
import { extractTextFromFile } from '@/src/lib/fileParser';
import { analyzeResume as analyzeResumeService } from '@/src/services/gemini';
import { AnalysisResult } from '@/src/types';

export function useAnalyzer(onSuccess?: (result: AnalysisResult) => void) {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isParsing, setIsParsing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resumeText, setResumeText] = useState("");
  const [jobDescription, setJobDescription] = useState("");
  const [fileDetails, setFileDetails] = useState<{ name: string; size: string; type: string } | null>(null);

  const handleFileUpload = async (file: File) => {
    setIsParsing(true);
    setError(null);
    try {
      const text = await extractTextFromFile(file);
      setResumeText(text);
      setFileDetails({
        name: file.name,
        size: (file.size / 1024).toFixed(1) + ' KB',
        type: file.name.split('.').pop()?.toUpperCase() || 'FILE'
      });
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsParsing(false);
    }
  };

  const analyzeResume = async () => {
    if (!resumeText.trim()) {
      setError("Please upload a resume or paste your text first.");
      return null;
    }
    
    setIsAnalyzing(true);
    setError(null);
    
    try {
      const data = await analyzeResumeService(resumeText, jobDescription);
      const result: AnalysisResult = {
        ...data,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: Date.now(),
        fileName: fileDetails?.name || 'Manual Input'
      };
      
      if (onSuccess) onSuccess(result);
      return result;
    } catch (err: any) {
      console.error("Analysis Error:", err);
      const errorMessage = err.message || "Unknown error";
      if (errorMessage.includes("API Key")) {
        setError("API Key missing or invalid. Please check your environment variables.");
      } else {
        setError(`Analysis failed: ${errorMessage}`);
      }
      return null;
    } finally {
      setIsAnalyzing(false);
    }
  };

  return {
    isAnalyzing,
    isParsing,
    resumeText,
    setResumeText,
    jobDescription,
    setJobDescription,
    error,
    setError,
    fileDetails,
    setFileDetails,
    handleFileUpload,
    analyzeResume
  };
}
