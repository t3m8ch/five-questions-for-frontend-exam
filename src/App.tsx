import { Route, Routes } from "react-router";
import "./App.css";
import { Link } from "react-router";
import { lazy, Suspense, type ReactNode } from "react";
import { Navigate } from "react-router";
import { observer } from "mobx-react-lite";
import { authStore } from "./store.ts";

const LazyHi = lazy(() => import("./lazy-hi.tsx"));

function Home() {
  return (
    <>
      <Suspense fallback={<p>Loading...</p>}>
        <LazyHi />
      </Suspense>
      <h1>Home</h1>
    </>
  );
}

function AboutUs() {
  return <h1>About us</h1>;
}

function Secret() {
  return <h1>Top secret</h1>;
}

const Login = observer(() => {
  if (authStore.isAuth) {
    return <button onClick={() => authStore.logout()}>Logout</button>;
  } else {
    return <button onClick={() => authStore.login()}>Login</button>;
  }
});

const ProtectedAuth = (page: ReactNode) => {
  if (authStore.isAuth) {
    return page;
  }

  return <Navigate to="/login" replace />;
};

const App = observer(() => {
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
      <p>Is auth: {authStore.isAuth ? "yes" : "no"}</p>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/secret" element={ProtectedAuth(<Secret />)} />
      </Routes>
    </div>
  );
});

export default App;
