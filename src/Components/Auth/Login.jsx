import {Container, Paper, Typography , Divider, TextField} from "@mui/material"
import { useState } from "react";
import {useAuth} from "../../Hooks/useAuth";
import {useNavigate} from "react-router-dom";
import Header from "../LayOut/Header";
import "./Login.css";
export default function Login(){
    const navigate = useNavigate();
    const {login} = useAuth();
    
    const [userData, setUserData]= useState({
        name:"",
        password:""
    })
    const handleLogin = () => {
        login(userData.email, userData.password);

    }
    return(
        <>
        <Header/>
        
            <div className="login-page">
            <Container maxWidth="sm">
                <Paper elevation={0} className="login-card">

                    <div className="login-heading">
                        <span>YOONSEUL</span>
                        <Typography variant="h1">
                            Welcome <em>Back.</em>
                        </Typography>
                        <p>It's lovely to have you here again.</p>
                
        </div>
        <Divider className="login-divider" />

                    <form onSubmit={handleLogin} className="login-form">

                        <TextField
                            label="Email Address"
                            type="email"
                            fullWidth
                            required
                            value={userData.email}
                            onChange={(e) =>
                                setUserData({
                                    ...userData,
                                    email: e.target.value
                                })
                            }
                        />

                        <TextField
                            label="Password"
                            type="password"
                            fullWidth
                            required
                            value={userData.password}
                            onChange={(e) =>
                                setUserData({
                                    ...userData,
                                    password: e.target.value
                                })
                            }
                        />

                        <button type="submit" className="login-submit">
                            Login
                        </button>

                    </form>

                    <div className="register-section">
                        <span>Don't have an account?</span>

                        <button
                            onClick={() => navigate("/reg")}
                            className="register-link"
                        >
                            Create Account
                        </button>
                    </div>

                </Paper>
                </Container>
        </div>
    
        
        </>
    );
}