import { useState } from "react";

interface AnalysisResult {
  emotion: string;
  summary: string;
  keywords: string[];
}

export default function DiaryPage() {
  const [text, setText] = useState<string>("");
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleAnalyze = () => {
    setResult({
      emotion: "긍정 😊",
      summary: "오늘은 전반적으로 밝고 긍정적인 하루였어요!",
      keywords: ["기분좋음", "평온함", "긍정"],
    });
  };

  return (
    <div className="pt-24 flex flex-col items-center px-6">
      {/* Title */}
      <h1 className="text-3xl font-extrabold text-gray-800 mb-2">
        AI 일기 분석
      </h1>
      <p className="text-gray-600 mb-8 text-center">
        오늘의 감정과 하루를 AI가 분석해드릴게요.
      </p>

      {/* Write/Analyze Card */}
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 border border-white/30">
        {/* Label */}
        <label className="block text-gray-800 font-bold mb-3 text-lg">
          ✏️ 오늘 하루는 어땠나요?
        </label>

        {/* Textarea */}
        <textarea
          className="w-full h-48 p-4 rounded-xl border border-gray-300 bg-white 
                     focus:ring-2 focus:ring-blue-400 focus:outline-none 
                     text-gray-700 resize-none shadow-sm"
          placeholder="일기를 자유롭게 적어보세요..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        ></textarea>

        {/* Analyze Button */}
        <button
          onClick={handleAnalyze}
          className="w-full mt-6 py-3 bg-blue-500 hover:bg-blue-600 text-white 
                     font-semibold rounded-xl transition shadow-md"
        >
          AI에게 분석 요청하기
        </button>

        {/* Divider */}
        {result && <div className="w-full h-px bg-gray-200 my-8"></div>}

        {/* AI Result */}
        {result && (
          <div className="animate-fadeIn">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              분석 결과 ✨
            </h2>

            {/* Emotion */}
            <div className="flex items-center mb-4">
              <span className="font-bold mr-2">감정:</span>
              <span className="px-4 py-1 rounded-full bg-green-100 text-green-700 font-semibold">
                {result.emotion}
              </span>
            </div>

            {/* Summary */}
            <p className="text-gray-700 mb-4 leading-relaxed">
              <span className="font-bold">요약:</span> {result.summary}
            </p>

            {/* Keywords */}
            <div>
              <p className="font-bold text-gray-800 mb-2">키워드</p>
              <div className="flex flex-wrap gap-2">
                {result.keywords.map((kw, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                  >
                    #{kw}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
