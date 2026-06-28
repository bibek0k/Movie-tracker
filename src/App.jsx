import "./css/App.css";
import MyLibrary from "./Pages/MyLibrary";
import Details from "./Pages/Details";
import Home from "./Pages/Home";
import { Routes, Route, Navigate } from "react-router-dom";
import { MovieProvider } from "./contexts/MovieContext";
import NavBar from "./Component/NavBar";

function App() {
  return (
    <MovieProvider>
      <NavBar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/library" element={<MyLibrary />} />
          <Route path="/favorites" element={<Navigate to="/library" replace />} />
          <Route path="/details/:mediaType/:id" element={<Details />} />
        </Routes>
      </main>
    </MovieProvider>
  );
}

export default App;

