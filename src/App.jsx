import { BrowserRouter, Routes, Route } from "react-router-dom";
import GiftPage from "./pages/GiftPage";
import BirthdayPage from "./pages/BirthdayPage";
import FinalPage from "./pages/FinalPage";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<GiftPage />} />
        <Route path="/birthday" element={<BirthdayPage />} />
        <Route path="/final" element={<FinalPage />} />
      </Routes>
    </BrowserRouter>
  );
}
