import { useEffect } from "react";
import { useNavigate } from "react-router-dom"

const LogoutComponent = () =>{
    const navigate = useNavigate();
    useEffect(()=>{
        localStorage.removeItem('apiToken')
        navigate("/")
    }, [])
    return(
        <>

        </>
        
    )
}

export default LogoutComponent