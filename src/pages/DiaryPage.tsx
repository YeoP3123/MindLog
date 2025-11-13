import { useState } from "react";
import { analyzeDiary, saveDiary } from "../api/api";

interface AnalysisResult {
  emotion: string;
  summary: string;
  keywords: string[];
}

export default function DiaryPage() {
  const [text, setText] = useState<string>("");
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");

  // 🔹 AI 분석 요청
  const handleAnalyze = async () => {
    if (!text.trim()) return alert("일기를 입력해주세요!");

    setLoading(true);
    setSaveMessage("");

    try {
      const data = await analyzeDiary(text);
      setResult({
        emotion: data.emotion,
        summary: data.summary,
        keywords: data.keywords,
      });
    } catch (err) {
      console.error(err);
      alert("AI 분석 중 오류가 발생했습니다.");
    } finally {
      setLoading(false);
    }
  };

  // 🔹 분석 결과 저장
  const handleSave = async () => {
    if (!result) return alert("먼저 AI 분석을 실행해주세요!");

    const payload = {
      userId: "guest",
      date: new Date().toISOString().slice(0, 10),
      text,
      ...result,
    };

    try {
      const res = await saveDiary(payload);
      if (res.success) setSaveMessage("일기가 성공적으로 저장되었습니다!");
    } catch (err) {
      console.error(err);
      alert("저장 중 오류가 발생했습니다.");
    }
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

      {/* Main Card */}
      <div className="w-full max-w-3xl bg-white/80 backdrop-blur-lg shadow-xl rounded-2xl p-8 border border-white/30">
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
          disabled={loading}
          className="w-full mt-6 py-3 bg-blue-500 hover:bg-blue-600 text-white 
                     font-semibold rounded-xl transition shadow-md disabled:opacity-50"
        >
          {loading ? "AI 분석 중..." : "AI에게 분석 요청하기"}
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
            <p className="font-bold text-gray-800 mb-2">키워드</p>
            <div className="flex flex-wrap gap-2 mb-6">
              {result.keywords.map((kw, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                >
                  #{kw}
                </span>
              ))}
            </div>

            {/* Save Button */}
            <button
              onClick={handleSave}
              className="w-full py-3 bg-green-500 hover:bg-green-600 text-white 
                         font-semibold rounded-xl transition shadow-md"
            >
              분석 내용 저장하기
            </button>

            {saveMessage && (
              <p className="text-green-600 mt-4 text-center font-semibold">
                {saveMessage}
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
