import * as pdfjslib from "pdfjs-dist";
import { GoogleGenerativeAI } from "@google/generative-ai";

import {
  GEMINI_MODEL,
  SYSTEM_INSTRUCTION,
  ANALYSIS_PROMPT_TEMPLATE
} from "../constants";

import { UploadedFile } from "../types";


// --- HELPER: Convert Base64 to Uint8Array ---
const base64ToUint8Array = (base64: string): Uint8Array => {
  const binary_string = window.atob(base64);
  const len = binary_string.length;
  const bytes = new Uint8Array(len);

  for (let i = 0; i < len; i++) {
    bytes[i] = binary_string.charCodeAt(i);
  }

  return bytes;
};


// --- HELPER: Extract text from PDF ---
const extractTextFromPDF = async (base64Data: string): Promise<string> => {
  try {

    const pdfjsLib = await import("pdfjs-dist");

    // worker setup
    // @ts-ignore
    pdfjsLib.GlobalWorkerOptions.workerSrc =
      `https://unpkg.com/pdfjs-dist@${pdfjsLib.version}/build/pdf.worker.min.mjs`;

    const data = base64ToUint8Array(base64Data);

    const loadingTask = pdfjsLib.getDocument({ data });
    const pdf = await loadingTask.promise;

    const pageTexts: string[] = [];

    for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {

      const page = await pdf.getPage(pageNum);
      const textContent = await page.getTextContent();

      const pageText = textContent.items
        .map((item: any) => item.str)
        .join(" ");

      pageTexts.push(`\n--- Page ${pageNum} ---\n${pageText}`);
    }

    return pageTexts.join("");

  } catch (error) {
    console.error("PDF Parsing Error:", error);
    throw new Error("Failed to extract text from PDF file.");
  }
};


// --- MAIN SERVICE ---
export const analyzePapers = async (
  textInput: string,
  files: UploadedFile[],
  customInstructions: string
): Promise<string> => {

  const apiKey = import.meta.env.VITE_GEMINI_API_KEY || (import.meta.env as any).API_KEY;
  console.log("API KEY:", apiKey);

  if (!apiKey) {
    throw new Error("Missing Gemini API Key.");
  }

  const genAI = new GoogleGenerativeAI(apiKey);
  const model = genAI.getGenerativeModel({ model: GEMINI_MODEL });


  // --- Extract text from PDFs ---
  let extractedTextContext = "";

  if (files && files.length > 0) {

    for (const file of files) {

      if ((file as any).mimeType === "application/pdf") {

        const pdfText = await extractTextFromPDF((file as any).data);

        extractedTextContext += `

[File: ${(file as any).name}]
${pdfText}

`;
      }
    }
  }


  // --- Construct Prompt ---
  let promptText = SYSTEM_INSTRUCTION + `

You are an expert Exam Strategist and Academic Tutor.

I have an exam in a few hours.

Analyze the previous year question papers and give:

1. Most Important Topics
2. Expected Exam Questions
3. Quick Revision Notes
4. High Probability Questions

-------------------------

USER INPUT:
${textInput}

-------------------------

PDF CONTENT:
${extractedTextContext}

-------------------------

CUSTOM INSTRUCTIONS:
${customInstructions}

`;

  promptText += ANALYSIS_PROMPT_TEMPLATE;


  // --- Call Gemini ---
  try {

    const result = await model.generateContent(promptText);

    return result.response.text() || "The Oracle returned an empty prophecy.";

  } catch (error: any) {

    console.error("Gemini API Error:", error);

    throw new Error(`Prediction failed: ${error.message || error}`);
  }

};