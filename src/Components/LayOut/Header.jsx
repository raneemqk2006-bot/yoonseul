import "./header.css"
import {useNavigate} from "react-router-dom"
import {useAuth} from "../../Hooks/useAuth"
import { IconButton } from "@mui/material";
export default function Header(){
    const navigate = useNavigate();
    const {currentUser} = useAuth();
    const {logout} = useAuth();
    return(
        <>
        <header className="site-header">
            <nav className="main-nav">
                <div className="logo-brand" onClick={() => navigate("/")}>
                    YOONSEUL
                </div>
                <div >
                    <ul className="nav-links">
                        <li className="nav-item" onClick={() => navigate("/")}>Home</li>
                        <li className="nav-item" onClick={() => navigate("/shop")}>Shop</li>
                        <li className="nav-item" onClick={() => navigate("/about")}>About</li>
                        {currentUser && Object.keys(currentUser).length > 0 && (
                            <li className="logout-item">
                                <IconButton onClick={() => logout()}>
                                    Logout
                                </IconButton>
                            </li>
                        )}
                        
                        
                    </ul>
                </div>
            </nav>
        </header>
        </>
    )
}