
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./components/Header";

import Home from "./pages/Home";
import Editions from "./pages/Editions";
import Editorials from "./pages/Editorials";
import Models from "./pages/Models";
import About from "./pages/About";
import EditionDetail from "./pages/EditionDetail";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/editions" element={<Editions />} />
        <Route path="/editions/filhos-do-vermelho" element={<EditionDetail />}/>
        <Route path="/editorials" element={<Editorials />} />
        <Route path="/models" element={<Models />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
