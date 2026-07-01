import { useEffect } from "react";
import { Log } from "./services/logger";

export default function App() {
  useEffect(() => {
    Log("frontend", "info", "component", "Application started");
  }, []);

  return <h1>Notification App</h1>;
}