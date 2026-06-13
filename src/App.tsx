import { Route, Routes } from "react-router";
import "./App.css";
import { Link } from "react-router";

function Home() {
  return <h1>Home</h1>;
}

function AboutUs() {
  return <h1>About us</h1>;
}

function App() {
  return (
    <div>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About us</Link>
        </li>
      </ul>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
      </Routes>
    </div>
  );
}

export default App;
