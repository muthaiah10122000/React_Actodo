import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"


function Signup(props) {


    const users = props.users
    const setusers = props.setusers
    const navigate = useNavigate()
  

    const [euname, seteuname] = useState()
    const [eupass, seteupass] = useState()

    function handleeuname(event) {

        seteuname(event.target.value)
    }

    function handleeupass(event) {

        seteupass(event.target.value)
    }

    function handleadd() {

        setusers([...users,{username:euname,pass:eupass},])
        navigate("/")
    }


    return(
        <div className="bg-black p-10 h-300px w-100px">
            <div className="bg-[#EFEFEF] p-10 border rounded-md">
                <h1 className="text-3xl font-medium">Hey Hi!</h1>
                <p>Sign up here..</p>
                <div className="flex flex-col gap-2 my-2">
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Username" onChange={handleeuname}></input>
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Password" onChange={handleeupass}></input>
                    <input type="text" className="w-52 border-black p-1 bg-transparent border rounded-md" placeholder="Confirm password"></input>
                    <button className="bg-[#FCA201] p-1 border rounded-md w-24 border-none" onClick={handleadd}>Submit</button>

                    <p>Already have an account? <Link to={"/"} className="underline">Login</Link></p>
                </div>
            </div>
        </div>
    )
  }

  export default Signup