import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import Navbar from "./components/Navbar";
import ProjectList from "./pages/ProjectList";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<ProjectList />}
        />

        <Route
          path="/projects/:id"
          element={<ProjectDetail />}
        />

        <Route
          path="/about"
          element={
            <div className="about-page">
              <h1>About ProjectHub</h1>
              <p>
                ProjectHub is a multi-page navigation
                application developed using React Router.
              </p>
            </div>
          }
        />

        <Route
          path="*"
          element={<NotFound />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
