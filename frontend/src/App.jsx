import Homepage from "./Components/Home";
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Signup from "./Components/Home/Signup";
import { ToastContainer } from 'react-toastify';

const  App =()=>{
  return(
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Homepage/>}/>
      <Route path="/Signup" element={<Signup/>}/>
    </Routes>
    <ToastContainer/>
    </BrowserRouter>
  );

};

export default App;
