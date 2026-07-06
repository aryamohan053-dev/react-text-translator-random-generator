import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import TranslatorPage from "./pages/TranslatorPage";
import GeneratorPage from "./pages/GeneratorPage";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/translator"
          element={<TranslatorPage />}
        />

        <Route
          path="/generator"
          element={<GeneratorPage />}
        />
      </Routes>

    </BrowserRouter>
  );
}

export default App;