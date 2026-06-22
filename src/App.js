import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./Navbar";
import Home from "./Home";
import About from "./About";
import Contact from "./Contact";
import "./App.css";
import ProfileCard from "./ProfileCard";
import Form from "./Form";
import Footer from "./Footer";
import Todo from "./Todo";
import Counter from "./Counter";
import FigureList from "./FigureList";

function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Navbar />

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>

          <div className="card-container">
            <ProfileCard
              name="Aditya"
              role="Software Engineer"
              image="https://picsum.photos/150"
            />
          </div>
          <Form />

            <div>
              <Todo />
            </div>

            <div>
               <Counter />
            </div>
            <div className="App">
               <FigureList />
            </div>

        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
