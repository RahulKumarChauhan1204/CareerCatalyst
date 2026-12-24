import * as pdfjsLib from 'pdfjs-dist';
import mammoth from 'mammoth';
// @ts-ignore
import pdfWorker from 'pdfjs-dist/build/pdf.worker.mjs?url';

// Configure PDF.js worker
// Using Vite's ?url suffix to get a valid URL for the worker from the node_modules
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorker;

export async function extractTextFromFile(file: File): Promise<string> {
  const name = file.name;
  const extension = name.split('.').pop()?.toLowerCase();

  try {
    if (extension === 'pdf') {
      return await extractTextFromPDF(file);
    } else if (extension === 'docx') {
      return await extractTextFromDOCX(file);
    } else if (extension === 'txt') {
      return await file.text();
    } else if (extension === 'doc') {
      // Mammoth primarily supports .docx
      throw new Error('Legacy .doc format is not supported. Please convert to .docx or .pdf.');
    } else {
      throw new Error(`Unsupported file format ( .${extension} ). Please upload PDF, DOCX, or TXT.`);
    }
  } catch (error: any) {
    console.error('File parsing error:', error);
    throw new Error(error.message || 'Failed to extract text from file.');
  }
}

async function extractTextFromPDF(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
  const pdf = await loadingTask.promise;
  let fullText = '';

  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i);
    const content = await page.getTextContent();
    
    // items can be TextItem or TextMark, we mainly care about TextItem.str
    const pageText = content.items
      .map((item: any) => item.str || '')
      .join(' ');
    
    fullText += pageText + '\n\n';
  }

  if (!fullText.trim()) {
    throw new Error('PDF appears to be empty or image-based. Please try a text-based PDF or paste manually.');
  }

  return fullText.trim();
}

async function extractTextFromDOCX(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.extractRawText({ arrayBuffer });
  return result.value;
}
