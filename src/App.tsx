import { useState } from "react";
import "./App.css";
import { FaChartBar, FaChartPie, FaFileDownload } from "react-icons/fa";
import { ScaterChart, LineChart, BarChart } from "./components/index";

function App() {
  const [chart, setChart] = useState("scater");

  function downloadFromUrl(url: string, filename: string) {
    const link = document.createElement("a");
    link.href = url;
    link.download = filename; // Sets the default name for the downloaded file
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  return (
    <div className="container">
      <div className="header">
        <FaChartBar />
        <h1>Welcome to Chart Visualization</h1>
        <FaChartPie />
      </div>

      <p>
        This is a small frontend project to visualize Charts realized with
        Plotly
      </p>
      <div className="visualizeSource">
        <p>Download the original code</p>
        <div className="icon">
          <FaFileDownload
            onClick={() =>
              downloadFromUrl("/ploty_visualizacion.ipynb", "source.ipynb")
            }
          />
        </div>
      </div>
      <div className="myHr"></div>

      <h2 className="secondaryHeader">Visualize Charts</h2>
      <div className="buttonsContainer">
        <button
          className={`button ${chart === "scater" ? "selected" : "notSelected"}`}
          onClick={() => setChart("scater")}
        >
          Polar Dispersion{" "}
        </button>
        <button
          className={`button ${chart === "lines" ? "selected" : "notSelected"}`}
          onClick={() => setChart("lines")}
        >
          Polar Lines
        </button>
        <button
          className={`button ${chart === "bar" ? "selected" : "notSelected"}`}
          onClick={() => setChart("bar")}
        >
          Polar Bars
        </button>
      </div>

      <div style={{ display: chart === "scater" ? "block" : "none" }}>
        <ScaterChart />
      </div>
      <div style={{ display: chart === "lines" ? "block" : "none" }}>
        <LineChart />
      </div>
      <div style={{ display: chart === "bar" ? "block" : "none" }}>
        <BarChart />
      </div>
      <div style={{ display: chart === "" ? "block" : "none" }}></div>
    </div>
  );
}

export default App;
