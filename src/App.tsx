import { useCallback, useState } from "react";
import {
  BrowserRouter,
  Route,
  Routes,
} from "react-router-dom";

// Components
import Intro from "./components/Intro/Intro";

// Pages
import Home from "./pages/Home/Home";
import Rooms from "./pages/Rooms/Rooms";
import Room3D from "./pages/Room3D/Room3D";
import Gastronomy from "./pages/Gastronomy/Gastronomy";

// Global styles
import "./App.css";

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

      <Routes>
        {/* HOME */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* ROOMS & SUITES */}
        <Route
          path="/rooms"
          element={<Rooms />}
        />

        {/* INDIVIDUAL ROOM 3D EXPERIENCE */}
        <Route
          path="/rooms/:roomId/3d"
          element={<Room3D />}
        />

        {/* GASTRONOMY */}
        <Route
          path="/gastronomy"
          element={<Gastronomy />}
        />

        {/* EXPERIENCES - FUTURE PAGE */}
        {/* <Route path="/experiences" element={<Experiences />} /> */}

        {/* NOT FOUND */}
        <Route
          path="*"
          element={<Home />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;