import { Routes, Route } from "react-router";
import Home from "./pages/Home.jsx";
import Joke from "./pages/joke.jsx";
import RootLayout from "./layouts/RootLayout";
import Login from "./pages/Login.jsx";
import AuthLayout from "./layouts/AuthLayout.jsx";
import Post from "./pages/Post.jsx";


export default function App() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
       <Route index element={<Home />} />

       <Route path="/joke" element={<Joke />} />

       <Route path="/post/:postId" element={<Post />} />
       </Route>

       <Route element={<AuthLayout />}>

       <Route path="/login" element={<Login />} />
       </Route>
     
     <Route path="*" element={<h1>not found</h1>}/>

    </Routes>
  );
};

