import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Expand, Move3D } from "lucide-react";
import { getRoomById } from "../../data/rooms";
import "./Room3D.css";

function Room3D() {
  const { roomId } = useParams();
  const room = roomId ? getRoomById(roomId) : undefined;

  if (!room) {
    return (
      <main className="room3d-page">
        <Link to="/rooms" className="room3d-back"><ArrowLeft size={16} /> BACK TO ROOMS</Link>
        <h1>Room not found</h1>
      </main>
    );
  }

  return (
    <main className="room3d-page">
      <header className="room3d-header">
        <Link to="/rooms" className="room3d-back"><ArrowLeft size={16} /> BACK TO ROOMS</Link>
        <Link to="/" className="room3d-logo">ELARA</Link>
        <span className="room3d-header-label">INTERACTIVE ROOM EXPERIENCE</span>
      </header>

      <section className="room3d-content">
        <div className="room3d-heading">
          <span>ELARA / {room.category}</span>
          <h1>{room.name}</h1>
          <p>Explore the space from every angle.</p>
        </div>

        <div className="room3d-viewer">
          <div className="room3d-placeholder">
            <div className="room3d-icon"><Move3D size={30} /></div>
            <span className="room3d-kicker">3D MODEL AREA</span>
            <h2>Your room, <i>in every dimension.</i></h2>
            <p>
              The interactive 3D model for this accommodation will appear here
              when its GLB file and Three.js viewer are connected.
            </p>
            <code>{room.modelPath}</code>
          </div>
          <button
            type="button"
            className="room3d-fullscreen"
            onClick={() => {
              const viewer = document.querySelector(".room3d-viewer");
              if (viewer?.requestFullscreen) void viewer.requestFullscreen();
            }}
            aria-label="Open viewer fullscreen"
          >
            <Expand size={17} />
          </button>
        </div>

        <div className="room3d-details">
          <div>
            <span>ROOM DETAILS</span>
            <h3>{room.name}</h3>
          </div>
          <p>{room.description}</p>
          <Link to="/rooms">RETURN TO ACCOMMODATIONS <ArrowLeft size={14} /></Link>
        </div>
      </section>
    </main>
  );
}

export default Room3D;
