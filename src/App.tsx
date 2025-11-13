import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import HomePage from "./pages/HomePage";
import DiaryPage from "./pages/DiaryPage";
import HistoryPage from "./pages/HistoryPage";
import StatsPage from "./pages/StatsPage";

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <div className="min-h-screen w-full bg-gradient-to-br from-blue-50 to-indigo-100 px-4 pb-20">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/write" element={<DiaryPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/stats" element={<StatsPage />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
