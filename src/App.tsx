import "./App.css";
import { GlobalLoader } from "./components/GlobalLoader/GlobalLoader";
import { Visualizer } from "./components/Visualizer/Visualizer";
import { loadingService } from "./services/loading.service";

export default function App() {
  return (
    <div style={{ padding: "50px" }}>
      <GlobalLoader />
      <button onClick={() => loadingService.show()}>Увімкнути лоадер</button>
      <button onClick={() => loadingService.hide()}>Вимкнути лоадер</button>
      <Visualizer />
    </div>
  );
}
