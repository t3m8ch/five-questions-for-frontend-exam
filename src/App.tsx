import { Route, Routes } from "react-router";
import "./App.css";
import { Link } from "react-router";
import { logout, login, useAppDispatch, useAppSelector } from "./store.ts";
import { lazy, Suspense, useEffect, type ReactNode } from "react";
import { Navigate } from "react-router";
import { fetchPostsThunk } from "./api.ts";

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

function Login() {
  const isAuth = useAppSelector((state) => state.auth.isAuth);
  const dispatch = useAppDispatch();

  if (isAuth) {
    return <button onClick={() => dispatch(logout())}>Logout</button>;
  } else {
    return <button onClick={() => dispatch(login())}>Login</button>;
  }
}

function Posts() {
  const dispatch = useAppDispatch();

  const status = useAppSelector((state) => state.posts.status);
  const posts = useAppSelector((state) =>
    state.posts.status === "fulfilled" ? state.posts.posts : [],
  );
  const error = useAppSelector((state) =>
    state.posts.status === "rejected" ? state.posts.error : null,
  );

  useEffect(() => {
    dispatch(fetchPostsThunk({ startFrom: 5 }));
  }, [dispatch]);

  return (
    <div>
      <p>Status: {status}</p>
      {error && <p>Error: {error}</p>}
      {posts.length > 0 && (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              ID: {post.id}; text: {post.text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

function ProtectedAuth(page: ReactNode) {
  const isAuth = useAppSelector((state) => state.auth.isAuth);

  if (isAuth) {
    return page;
  }

  return <Navigate to="/login" replace />;
}

function App() {
  const isAuth = useAppSelector((state) => state.auth.isAuth);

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
          <Link to="/posts">Posts</Link>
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
        <Route path="/posts" element={<Posts />} />
      </Routes>
    </div>
  );
}

export default App;
