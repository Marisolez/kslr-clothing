// import { useState } from "react";
// import CategoryItem from "./components/category-item/category-item.component";
import { Route, Routes } from "react-router-dom";
import Home from "./routes/home/home.component";
import Navigation from "./routes/navigation/navigation.component";
// import SignIn from "./routes/sing-in/sign-in.component";
import Authentication from "./routes/authentication/authentication.component";
// import Directory from "./components/directory/directory.component";



const Shop = () => {
  return <h1>I am a shop page</h1>;
};

const App = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Navigation />}>
          <Route index element={<Home />} />
          <Route path="shop" element={<Shop />} />
          <Route path="auth" element={<Authentication />} />
        </Route>
      </Routes>
      {/* <Directory categories={categories} /> */}
    </>
  );
};

export default App;
