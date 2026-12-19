import { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { invoke } from "@tauri-apps/api/core";
import "./style.css";

function App() {
  const [status, setStatus] = useState("Connecting to the Android app shell…");

  useEffect(() => {
    invoke<string>("android_foundation_status")
      .then(setStatus)
      .catch(() => setStatus("The Android shell loaded, but its native status command did not respond."));
  }, []);

  return (
    <main className="screen">
      <div className="brand-mark" aria-hidden="true">P</div>
      <p className="eyebrow">PRISM DOWNLOAD MANAGER</p>
      <h1>Prism for Android</h1>
      <p className="intro">
        The Android foundation is in place. This build verifies the mobile app shell
        and its connection to native Rust code.
      </p>
      <section className="status-card" aria-live="polite">
        <span className="status-dot" />
        <div>
          <strong>Native connection</strong>
          <p>{status}</p>
        </div>
      </section>
      <section className="next-card">
        <h2>What comes next</h2>
        <ul>
          <li>Connect the shared HTTP/HTTPS download engine.</li>
          <li>Add download progress, pause, resume, and history.</li>
          <li>Test storage permissions and background downloads on a real phone.</li>
        </ul>
      </section>
      <footer>Foundation build · Not yet a functional download manager</footer>
    </main>
  );
}

createRoot(document.getElementById("root")!).render(<App />);
