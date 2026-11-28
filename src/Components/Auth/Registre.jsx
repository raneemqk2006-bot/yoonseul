import {Container, Paper, Typography , Divider, TextField} from "@mui/material";
import {useState} from "react";
import {useAuth} from "../../Hooks/useAuth";
import {useNavigate} from "react-router-dom";
import "./Register.css";
import Header from "../LayOut/Header";
export default function Register(){
    const navigate = useNavigate();
    const [userData, setuserData] = useState({
        name:"",
        email:"",
        password:"",
        confirmPassword:""

    });
    const {register} = useAuth();
    
    const handleSubmit = (e) => {
        e.preventDefault()
        register(userData);

    
    };
    
    return(
        <>
        <Header/>
        <div className="register-page">
            <Container maxWidth="sm">
                <Paper elevation={0} className="register-card">
                    <div className="register-heading">
                        <span>YOONSEUL</span>
                            <Typography variant="h1">
                                Creat <em>Account.</em>
                            </Typography>
                        <p>Begin your own little beauty ritual.</p>
                    </div>
                    <Divider className="register-divider"/>
                    <form  className="regsiter-form">
                        <TextField label="Enter Your Name" fullWidth onChange={(e) => setuserData({...userData, name:e.target.value}) }/>
                        <TextField label="Enter Your Email" type="email" fullWidth onChange={(e) => setuserData({...userData, email:e.target.value}) }/>
                        <TextField label="Enter Your Password" type="password" fullWidth onChange={(e) => setuserData({...userData, password:e.target.value}) }/>
                        <TextField label="Enter Your Confirm Password" type="password" fullWidth onChange={(e) => setuserData({...userData, confirmPassword:e.target.value}) }/>
                        <button type="submit" className="register-submit" onClick={(e)=> handleSubmit(e)}>Creat Account</button>
                    </form>
                    <div className="register-login-section">
                        <span>Already have an account?</span>
                        <button onClick={() => navigate("/log")} className="register-login-button">Login</button>
                    </div>

                </Paper>
            </Container>
        </div>
        
        </>
    )
}