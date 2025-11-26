import {BrowserRouter, Routes, Route } from "react-router-dom";
import routes from "./routes"
import NavigationBar from "./components/navigationBar";

function App() {
  return (
    
    <BrowserRouter>
    <>
        <NavigationBar/>
        <Routes>
          {routes.map((route, index) => (
            <Route key={index} path={route.path} element={route.element} />
          ))}
        </Routes>
    </>
      </BrowserRouter>

      
  );
}

export default App;
