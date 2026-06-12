import "./App.css";
import "@google/model-viewer";

function App() {
  return (
    <div style={{ width: "100vw", height: "100vh" }}>
      <model-viewer
        style={{ width: "100%", height: "100%" }}
        src="./models/tree_gltfpack.glb"
        ios-src="./models/tree_gltfpack.usdz"
        ar
        ar-modes="webxr scene-viewer quick-look"
        ar-scale="auto"
        ar-placement="floor"
        camera-controls
        shadow-intensity="1"
      >
        <button>Enter AR</button>
      </model-viewer>
    </div>
  );
}

export default App;
