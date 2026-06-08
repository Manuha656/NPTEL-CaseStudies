import { useState,useEffect } from "react"

function Login(){
    const [email,setEmail] = useState("");
    
    useEffect(()=>{
        console.log("Email updateddd:",email);
    },[email])
    return(
        <>
            <input value={email} onChange={e=>setEmail(e.target.value)}></input>
            <button onClick={()=>setEmail("")}>Reset</button>
        </>
    )
}

export default Login