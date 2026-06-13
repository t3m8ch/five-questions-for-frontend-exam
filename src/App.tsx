import { Route, Routes } from "react-router";
import "./App.css";
import { Link } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import { logout, login, selectIsAuth } from "./store.ts";
import type { ReactNode } from "react";
import { Navigate } from "react-router";

function Home() {
  return <h1>Home</h1>;
}

function AboutUs() {
  return <h1>About us</h1>;
}

function Secret() {
  return <h1>Top secret</h1>;
}

function Login() {
  const isAuth = useSelector(selectIsAuth);
  const dispatch = useDispatch();

  if (isAuth) {
    return <button onClick={() => dispatch(logout())}>Logout</button>;
  } else {
    return <button onClick={() => dispatch(login())}>Login</button>;
  }
}

function ProtectedAuth(page: ReactNode) {
  const isAuth = useSelector(selectIsAuth);

  if (isAuth) {
    return page;
  }

  return <Navigate to="/login" replace />;
}

function App() {
  const isAuth = useSelector(selectIsAuth);

  return (
    <div>
      <ul>
        <li>
          <Link to="/">Home</Link>
        </li>
        <li>
          <Link to="/about">About us</Link>
        </li>
        <li>
          <Link to="/secret">Secret</Link>
        </li>
        <li>
          <Link to="/login">Login</Link>
        </li>
      </ul>
      <p>Is auth: {isAuth ? "yes" : "no"}</p>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/secret" element={ProtectedAuth(<Secret />)} />
      </Routes>
    </div>
  );
}

export default App;
