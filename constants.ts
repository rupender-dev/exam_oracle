// The Gemini Model
export const GEMINI_MODEL = 'gemini-flash-latest';

export const SYSTEM_INSTRUCTION = `You are an expert Exam Strategist and Academic Tutor. Your goal is to analyze past year question papers (PYQs) to predict the likely content of upcoming exams and provide a rapid revision guide. You are urgent, encouraging, and highly structured.`;

export const ANALYSIS_PROMPT_TEMPLATE = 
  `

Analyze the previous year question papers and generate an exam preparation report.

Return the response in this format:

## Important Topics
List the most repeated and important topics. 
## Topic Weightage Analysis
Estimate the weightage of each important topic based on frequency in previous papers.

Format:
Topic - Frequency - Estimated Weightage

Example:
Normalization - 6 times - 25%
Deadlock - 4 times - 18%
TCP vs UDP - 3 times - 12%
## Topic Frequency Analysis
Show which topics appear most frequently in the papers.

Format:
Topic - Frequency

Example:
Normalization - 6
Deadlock - 4
Transactions - 3

## Expected Exam Questions
Generate 8 predicted exam questions.

## Quick Revision Notes
Give short notes for the important topics. 
## Topic Frequency Analysis
Show which topics appear most frequently in the papers.

Format:
Topic - Frequency count

Example:
Normalization - 6
Deadlock - 4


## Expected Exam Questions
Predict the most probable exam questions.

Example:
1. Explain Normalization. (Probability: 85%)
2. What is Deadlock? (Probability: 70%)


## MCQ Practice
Generate 5 MCQ questions based on the topics.

Format:
Question

A)
B)
C)
D)

Answer:


## Smart Study Plan
Create a quick study plan for exam preparation.

Example:

Hour 1 → Most important topic  
Hour 2 → Second important topic  
Hour 3 → Practice questions  
Hour 4 → Revision

## MCQ Practice
Generate 5 MCQ questions with options and answers.

Example format:

Important Topics
- Topic 1
- Topic 2

Expected Questions
1. Question
2. Question

Quick Revision Notes
Topic
- Point
- Point

MCQ
Question
A)
B)
C)
D)
Answer:
`; `### YOUR INSTRUCTIONS:
Analyze the provided text above strictly. Do not use outside knowledge unless necessary to explain a concept found in the text. Output your response in clear, high-contrast Markdown using the following structure. 

**IMPORTANT: Use Markdown Headers (##) for each main section.**

## 📊 Executive Summary & Patterns
* Summarize the recurring themes across all papers.
* Identify the specific chapters or modules that appear most frequently (Pareto Principle: Which 20% of topics carry 80% of the weight?).

## 🔮 The Crystal Ball (Top 5 Predictions)
* Based on frequency, identify the top 5 questions/topics that are practically guaranteed to appear.
* *Format:* Question/Topic name + (Frequency/Importance Level).

## ⚡ Quick-Fire Revision (The "Must-Knows")
* For the top 5 predictions above, explain the answer/concept in simple, quick-to-revise bullet points.
* Focus on keywords and definitions I can write down to get full marks.

## 🧠 The Cheat Sheet
* List specific formulas, dates, diagrams, or technical keywords that I must memorize immediately.

## ⏰ 1-Hour Power Plan
* Create a strict minute-by-minute timeline for the next 60 minutes to pass this exam (e.g., "0-10 mins: Memorize [Topic A]").

**Tone:** Urgent, encouraging, and highly structured. Use emojis (🚨, 💡, ⚡) to guide my eye. Use bolding for key terms.`;