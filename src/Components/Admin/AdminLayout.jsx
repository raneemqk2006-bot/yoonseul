import {Box, Typography} from "@mui/material";
import {useAuth} from "../../Hooks/useAuth";
import Sidebar from "../../Components/Admin/Sidebar/Sidebar";
import {useState} from "react"
import { Outlet } from "react-router-dom";
import "./Sidebar/AdminLayout.css";
export default function AdminDashboard(){
    const {currentUser} = useAuth();
    const [isOpen, setIsOpen] = useState(true);
    const handleClick = () => {
        setIsOpen(!isOpen);
    }
    
    return(
        <>
        <Box className="admin-layout">
            <Box>
                
            <Sidebar onClick={handleClick} open={isOpen}/>
            </Box>
            <Box className="admin-content">
                <Typography className="admin-welcome">Hi {currentUser.name}!</Typography>
                <Outlet/>
            </Box>
            
            

        </Box>
        </>
    )
}