import toast from "react-hot-toast"
import {useState} from "react";
import {useNavigate} from "react-router-dom"
import { AuthContext } from "./AuthContext";

export const AuthProvider = ({children}) => {
    const navigate = useNavigate();
    const [users, setUsers] = useState(JSON.parse(localStorage.getItem("users")) || []);
    const [currentUser, setCurrentUser] = useState(JSON.parse(localStorage.getItem("currentUser")) || []);

    const getAllUsers = async () => {
        try{
            const users = JSON.parse(localStorage.getItem("users"));
            setUsers(users);

        }catch(error){
            toast.error(error);
            console.log(error);
            return;
            

        }
    }
    const register = async(data) => {
        try{
            if(!data.name || !data.email || !data.password || !data.confirmPassword){
                toast.error("please fill all fields");
                return;

            }
            console.log(1)
            if(data.name.length < 3){
                toast.error("please enter a valid name");
                return;

            }
            console.log(2)

            if(data.password !== data.confirmPassword){
                toast.error("password do not match!")
            }
            console.log(13)

            const passwordRegex = /^(?=.*\d)(?=.*[A-Z])(?=.*[a-z])(?=.*[^\w\d\s:])([^\s]){8,16}$/
            if(!passwordRegex.test(data.email)){
                toast.error("password contain at leat one uppercase")
            }
            console.log(4)

            const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
            if(!emailRegex.test(data.email)){
                toast.error("please enter a valid email.")
                return;

            }
            console.log(5)

            const isExist = users.find(user => user.email === data.email)
            console.log(isExist);
            if(isExist){
                toast.error("you already have account!")
            }
            toast.success("registered successfully");
            const newUser ={
                name: data.name,
                email: data.email,
                password: data.password,
                id: Date.now(),
                role : "admin"
                
            }
            const updateUsers = [...users, newUser]
            localStorage.setItem("users", JSON.stringify(updateUsers))
            getAllUsers()
            toast.error("registered successfully, please login to continue")
            navigate("/log")


        }catch(error) {
            toast.error(error);
            console.log(error);
            return;
            

        }


    }
    const login = async (email, password) => {
        try {
            if(!email || !password){
                toast.error("please fill all fields.")
                return;
            }
            const isExist = users.find(user => user.email === email)
            if(isExist){
                toast.error("ypu dont have an account")
            }
            if(isExist.password !== password){
                toast.error("password is not correct")
            }
            setCurrentUser(isExist)
            localStorage.setItem("CurrentUser", JSON.stringify(isExist))
            toast.success("login successfully")
            if(isExist.role === "user"){
                navigate("/")
            }
            else if(isExist.role === "admin"){
                navigate("/admindashboard")
            }
        } catch(error){
            toast.error(error);
            console.log(error);
            return;


        }
    }
    const logout = async() => {
        try{
            localStorage.removeItem(currentUser)
            toast.success("logout successfully")
            navigate("/log")
            setCurrentUser(null);

        } catch(error){
            toast.error(error);
            console.log(error)
            return;

        }
    }

    return<AuthContext.Provider value={{
        users, currentUser, login, logout, register, setUsers, getAllUsers,
    }}>
        {children}
    </AuthContext.Provider>



};