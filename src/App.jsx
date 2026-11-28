import Register from "./Components/Auth/Registre"
import Login from "./Components/Auth/Login";
import Home from "./Pages/Home"
import Toaster from "react-hot-toast"
import {Route, Routes} from "react-router-dom"
import AdminDashboard from "./Components/Admin/AdminDashboard";
import About from "./Pages/About";
import ManageUsers from "./Components/Admin/Manage/ManageUsers/ManageUsers";
import AdminLayout from "./Components/Admin/AdminLayout";
import ManageProducts from "./Components/Admin/Manage/ManageProducts/ManageProducts";
import ManageMessages from "./Components/Admin/Manage/ManageMessages/ManageMessages";
import Shop from "./Pages/Shop";
import SkinQuiz from "./Pages/SkinQuiz";
import Cart from "./Pages/Cart";
import Contact from "./Components/Contact/Contact";

export default function App(){
  return(
    <>
    <Toaster position="top-center"/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/shop" element={<Shop/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/reg" element={<Register/>}/>
      <Route path="/log" element={<Login/>}/>
      <Route path="/skin" element={<SkinQuiz/>}/>
      <Route path="/contact" element={<Contact/>}/>
      


      <Route path="/admin" element={<AdminLayout/>}>
        <Route path="dashboard" element={<AdminDashboard/>}/>
        <Route path="dashboard/users" element={<ManageUsers/>}/>
        <Route path="dashboard/products" element={<ManageProducts/>}/>
        <Route path="dashboard/messages" element={<ManageMessages/>}/>

      </Route>
      
    </Routes>
    
    </>
  )
}