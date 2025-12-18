
import HomePage from "./pages/home";
import AboutPage from "./pages/About";
import ServicePage from "./pages/services";
import Signup from "./pages/signup";



import { BrowserRouter,Routes,Route } from "react-router-dom";
import Layout from "./layout/layout";

function App(){
  return(
  
    <BrowserRouter>
     <Routes>
      <Route path="/" element={<Layout/>}>
      <Route index element={<HomePage/>}/>
      <Route path="/signup" element={<Signup/>}/>
      

      
      <Route path="/About" element={<AboutPage/>}/>
      <Route path="/services" element={<ServicePage/>}/>
      </Route>
     </Routes>
    </BrowserRouter>
    
  )
}

export default App;