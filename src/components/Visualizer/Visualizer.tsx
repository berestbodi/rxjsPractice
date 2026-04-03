import { useWindowWidth } from "../../hooks/useWindowWidth";

export const Visualizer = () => {
  const width = useWindowWidth();

  return (
    <div
      style={{
        padding: "20px",
        background: "#2b282c",
        borderRadius: "12px",
        textAlign: "center",
      }}
    >
      <h4>Smart Resize Monitor</h4>
      <p style={{ fontSize: "24px", color: "#00ffcc" }}>{width}px</p>
      <small style={{ color: "#888" }}>
        Змініть розмір вікна (крок оновлення {">"} 50px)
      </small>
    </div>
  );
};
