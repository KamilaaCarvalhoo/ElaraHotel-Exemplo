
import { useCallback, useState } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";

import Intro from "./components/Intro/Intro";

import Home from "./pages/Home/Home";
import Rooms from "./pages/Rooms/Rooms";
import Room3D from "./pages/Room3D/Room3D";
import Gastronomy from "./pages/Gastronomy/Gastronomy";

import "./App.css";

function App() {
  const [showIntro, setShowIntro] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setShowIntro(false);
  }, []);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      {showIntro && (
        <Intro onComplete={handleIntroComplete} />
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/rooms/:roomId/3d" element={<Room3D />} />
        <Route path="/gastronomy" element={<Gastronomy />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
