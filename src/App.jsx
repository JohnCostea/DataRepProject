import { Routes, Route } from "react-router-dom";
import TopBar from "./components/TopBar";
import ShelfPage from "./pages/ShelfPage";
import MissingPage from "./pages/MissingPage";

const App = () => (
  <div className="app-shell">
    <TopBar />
    <main className="page-area">
      <Routes>
        <Route path="/" element={<ShelfPage />} />
        <Route path="*" element={<MissingPage />} />
      </Routes>
    </main>
  </div>
);

export default App;
