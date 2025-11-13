import { useEffect, useState } from "react";
import { fetchHistory } from "../api/api";

interface HistoryItem {
  userId: string;
  createdAt: string;
  text: string;
  emotion: string;
  summary: string;
  keywords: string[];
}

export default function HistoryPage() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // 🔹 페이지 로드 시 DB에서 불러오기
  useEffect(() => {
    const load = async () => {
      try {
        const data = await fetchHistory();
        setHistory(data);
      } catch (err) {
        console.error(err);
        setError("기록을 불러오는 중 오류가 발생했습니다.");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="pt-24 px-6 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">지난 기록</h1>

      {/* 로딩 UI */}
      {loading && (
        <p className="text-gray-600 mt-10">⏳ 기록을 불러오는 중...</p>
      )}

      {/* 오류 UI */}
      {error && <p className="text-red-500 mt-10 font-semibold">{error}</p>}

      {/* 기록 목록 */}
      <div className="w-full max-w-3xl space-y-6">
        {history.length === 0 && !loading && !error && (
          <p className="text-gray-500 text-center mt-10">
            아직 저장된 기록이 없습니다.
          </p>
        )}

        {history.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-md rounded-2xl shadow p-6 
                       border border-white/30 hover:shadow-lg transition"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-800">
                {item.createdAt.slice(0, 10)}
              </h2>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                {item.emotion}
              </span>
            </div>

            <p className="text-gray-700 mb-3">
              <span className="font-bold">요약:</span> {item.summary}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.keywords?.map((kw, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm"
                >
                  #{kw}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
