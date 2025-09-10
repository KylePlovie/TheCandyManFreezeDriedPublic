
import { Link } from "react-router-dom";
import "./UnderConstruction.css";

function UnderConstruction() {
  return (
    <div className="under-construction">
      <h1>🚧 Under Construction 🚧</h1>
      <p>This page is currently being built. Check back soon!</p>
      <Link to="/" className="home-btn">⬅ Back to Home</Link>
    </div>
  );
}

export default UnderConstruction;
