import React, { useState } from "react";
import { analyzePapers } from "../services/geminiService";

interface Props {
  result: string;
}

interface Message {
  role: "user" | "ai";
  text: string;
}

export default function StudyAssistant({ result }: Props) {

  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const askAI = async () => {

    if (!question.trim()) return;

    const userMessage: Message = { role: "user", text: question };

    setMessages(prev => [...prev, userMessage]);
    setLoading(true);

    const prompt = `
You are an AI Study Assistant.

Use the following exam analysis to help the student.

Content:
${result}

Student Question:
${question}

Explain clearly in simple words with examples.
`;

    try {

      const response = await analyzePapers(prompt, [], "");

      const aiMessage: Message = {
        role: "ai",
        text: response
      };

      setMessages(prev => [...prev, aiMessage]);

    } catch (err) {

      setMessages(prev => [
        ...prev,
        { role: "ai", text: "Error getting answer." }
      ]);

    }

    setQuestion("");
    setLoading(false);
  };

  return (
    <div className="mt-16 p-6 bg-slate-900 rounded-xl border border-slate-700">

      <h2 className="text-xl font-bold mb-4">
        📚 AI Study Assistant
      </h2>

      {/* Chat messages */}
      <div className="space-y-4 max-h-[400px] overflow-y-auto mb-4">

        {messages.map((msg, index) => (

          <div
            key={index}
            className={`p-3 rounded-lg ${
              msg.role === "user"
                ? "bg-indigo-600 text-white ml-auto max-w-[70%]"
                : "bg-slate-800 text-slate-200 max-w-[70%]"
            }`}
          >
            {msg.text}
          </div>

        ))}

        {loading && (
          <div className="text-sm text-slate-400">
            AI is thinking...
          </div>
        )}

      </div>

      {/* Input box */}
      <div className="flex gap-2">

        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask anything about the topic..."
          className="flex-1 p-2 rounded bg-slate-800 text-white border border-slate-600"
        />

        <button
          onClick={askAI}
          className="px-4 py-2 bg-indigo-600 rounded text-white"
        >
          Ask
        </button>

      </div>

    </div>
  );
}