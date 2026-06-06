import "./App.css";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Register from "./pages/register";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import PostJob from "./pages/PostJob";
import Workers from "./pages/Workers";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <div style={{ padding: "20px" }}>
        <h1>Worker Connect</h1>

        <nav
          style={{
            display: "flex",
            gap: "15px",
            justifyContent: "center",
            marginBottom: "20px",
          }}
        >
          <Link to="/">Dashboard</Link>
          <Link to="/jobs">Jobs</Link>
          <Link to="/workers">Workers</Link>
          <Link to="/register">Register</Link>
          <Link to="/postjob">Post Job</Link>
        </nav>

        <hr />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/workers" element={<Workers />} />
          <Route path="/register" element={<Register />} />
          <Route path="/postjob" element={<PostJob />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;