import { useSettings } from "./hooks/useSettings";
import "./App.css";

function App() {
  const { settings, updateSetting, status } = useSettings();

  return (
    <div className={`App ${settings.theme}`}>
      <h2>Settings Manager</h2>

      <div>
        <label className="label">Name:</label>
        <input
          className="input"
          value={settings.name}
          onChange={(e) => updateSetting("name", e.target.value)}
        />
      </div>

      <div>
        <label className="label">Theme:</label>
        <select
          className="input"
          value={settings.theme}
          onChange={(e) => updateSetting("theme", e.target.value)}
        >
          <option value="light">Light</option>
          <option value="dark">Dark</option>
        </select>
      </div>

      <div>
        <label>
          <input
            className="checkbox"
            type="checkbox"
            checked={settings.autoRefresh}
            onChange={(e) => updateSetting("autoRefresh", e.target.checked)}
          />
          Auto refresh
        </label>
      </div>

      <p className="success">Status: {status}</p>

      {settings.name && <h3>Welcome, {settings.name}</h3>}
    </div>
  );
}

export default App;
