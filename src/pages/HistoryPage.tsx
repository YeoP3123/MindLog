interface HistoryItem {
  date: string;
  emotion: string;
  summary: string;
  keywords: string[];
}

export default function HistoryPage() {
  // 🔹 테스트용 Mock 데이터
  const mockHistory: HistoryItem[] = [
    {
      date: "2025-11-10",
      emotion: "긍정 😊",
      summary: "오늘은 하루 종일 기분 좋은 날이었다!",
      keywords: ["긍정", "활발", "행복"],
    },
    {
      date: "2025-11-09",
      emotion: "중립 😐",
      summary: "큰 일은 없었고 평범한 하루였음.",
      keywords: ["평범", "일상"],
    },
    {
      date: "2025-11-08",
      emotion: "부정 😞",
      summary: "조금 스트레스 받는 일이 많았다...",
      keywords: ["스트레스", "피곤"],
    },
  ];

  return (
    <div className="pt-24 px-6 flex flex-col items-center">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6">지난 기록</h1>

      <div className="w-full max-w-3xl space-y-6">
        {mockHistory.map((item, idx) => (
          <div
            key={idx}
            className="bg-white/80 backdrop-blur-md rounded-2xl shadow p-6 border border-white/30 hover:shadow-lg transition cursor-pointer"
          >
            <div className="flex justify-between items-center mb-3">
              <h2 className="text-xl font-bold text-gray-800">{item.date}</h2>
              <span className="px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold">
                {item.emotion}
              </span>
            </div>

            <p className="text-gray-700 mb-3">
              <span className="font-bold">요약:</span> {item.summary}
            </p>

            <div className="flex flex-wrap gap-2">
              {item.keywords.map((kw, i) => (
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
