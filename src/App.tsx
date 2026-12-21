
import { useCallback, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
  useLocation,
} from "react-router-dom";

import Intro from "./components/Intro/Intro";

import Home from "./pages/Home/Home";
import Rooms from "./pages/Rooms/Rooms";
import Room3D from "./pages/Room3D/Room3D";
import Gastronomy from "./pages/Gastronomy/Gastronomy";

import "./App.css";

function AppRoutes() {
  const location = useLocation();

  return (
    <Routes location={location} key={location.pathname}>
      {/* HOME */}
      <Route path="/" element={<Home />} />

      {/* ROOMS & SUITES */}
      <Route path="/rooms" element={<Rooms />} />

      {/* 3D ROOM EXPERIENCE */}
      <Route path="/rooms/:roomId/3d" element={<Room3D />} />

      {/* GASTRONOMY */}
      <Route path="/gastronomy" element={<Gastronomy />} />

      {/* NOT FOUND */}
      <Route path="*" element={<Home />} />
    </Routes>
  );
}

function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {/* Opening animation */}
      {showIntro && (
        <Intro onComplete={handleIntroComplete} />
      )}

      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
