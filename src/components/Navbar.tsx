import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const { pathname } = useLocation();

  const active = "text-blue-600 font-semibold";
  const normal = "text-gray-600 hover:text-gray-800";

  return (
    <nav className="w-full bg-white shadow-sm py-4 px-6 flex justify-between items-center fixed top-0 left-0 z-50">
      <div className="text-xl font-bold text-gray-800">MindLog</div>

      <div className="flex gap-6 text-md">
        <Link className={pathname === "/" ? active : normal} to="/">
          홈
        </Link>
        <Link className={pathname === "/write" ? active : normal} to="/write">
          일기쓰기
        </Link>
        <Link
          className={pathname === "/history" ? active : normal}
          to="/history"
        >
          기록보기
        </Link>
        <Link className={pathname === "/stats" ? active : normal} to="/stats">
          통계
        </Link>
      </div>
    </nav>
  );
}
