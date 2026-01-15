import { useState } from "react"
import { Link } from "react-router-dom"
import { useNavigate } from "react-router-dom"

function Login(props) {

    const users = props.users
    const navigate = useNavigate()
    
    const [uname, setuname] = useState("")
    const [upass, setupass] = useState("")
    const [ruser, setruser] = useState(true)

    function handleuname(event) {

        setuname(event.target.value)
    }

    function handleupass(event) {

        setupass(event.target.value)
    }

    function handlesubmit() {

        let userfound = false


        users.forEach(function(item){

            if(item.username === uname && item.pass === upass) {

                console.log("Login successfull")
                userfound = true
                navigate("/landing",{state:{user:uname}})
            }

            if(userfound === false) {
                setruser(false)
                console.log("Login failed")
            }
        })
    }

    return(
        <div className="bg-black p-10 h-300px w-100px">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi!</h1>
                {ruser?<p>I can help you manage your activities after you login :)</p> : <p className="text-red-700">Could not find your account. Please signup...</p>}
                
                <div className="flex flex-col gap-2 my-2">
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Username" onChange={handleuname}></input>
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Password" onChange={handleupass}></input>
                    <button className="bg-[#8272DA] p-1 border rounded-md w-24 border-none" onClick={handlesubmit}>Submit</button>

                    <p>Don't have an account? <Link to={"/signup"} className="underline">Signup</Link></p>
                </div>
            </div>
        </div>
    )
  }

  export default Login