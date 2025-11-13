import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="pt-24 flex flex-col items-center px-6">
      <h1 className="text-5xl font-extrabold text-gray-800 tracking-tight mb-6">
        MindLog
      </h1>

      <p className="text-gray-600 max-w-2xl text-center text-lg mb-8">
        당신의 하루를 기록하고, 감정을 되돌아보세요. AI가 당신의 마음을 분석해
        드립니다.
      </p>

      <Link
        to="/write"
        className="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-xl shadow-md text-lg"
      >
        일기 작성하러 가기
      </Link>

      <div className="max-w-3xl mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Card 1 */}
        <div className="bg-white/80 backdrop-blur-sm shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold mb-3 text-gray-800">감정 분석</h3>
          <p className="text-gray-600 text-sm">
            AI가 당신의 글을 읽고 감정과 분위기를 분석합니다.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-white/80 backdrop-blur-sm shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold mb-3 text-gray-800">키워드 추출</h3>
          <p className="text-gray-600 text-sm">
            하루를 대표하는 키워드를 뽑아 정리해줘요.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-white/80 backdrop-blur-sm shadow rounded-xl p-6 text-center">
          <h3 className="text-xl font-bold mb-3 text-gray-800">감정 통계</h3>
          <p className="text-gray-600 text-sm">
            지난 기록을 기반으로 감정 변화를 시각화해줍니다.
          </p>
        </div>
      </div>
    </div>
  );
}
