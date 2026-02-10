import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";

import DefaultComponent from "./views/DefaultComponent/DefaultComponent";


function App() {
  const navigate = useNavigate();

  useEffect(() => {
    // Redirect to login if no token is found and route is not login page
    if (!localStorage.getItem("token")) {
      // navigate("/login");
    }
  }, [navigate]);

  return (
    <>
      <DefaultComponent />
    </>
  );
}

export default App;
