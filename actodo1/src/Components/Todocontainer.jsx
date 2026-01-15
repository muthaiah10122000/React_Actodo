import Todoform from "./Todoform"
import Todolist from "./Todolist"
import { useState } from "react"

function Todocontainer() {

    const [listarr, setlistarr] = useState([
        {
            id:1,
            activity:"Get up at 6"
        },
        {
            id:2,
            activity:"Go for a walk"
        },
        {
            id:3,
            activity:"Have a breakfast"
        }
    ])

    return (

        

        <div>

            <div className="flex gap-5 flex-wrap">
            <Todoform listarr={listarr} setlistarr={setlistarr}></Todoform>
            <Todolist listarr={listarr} setlistarr={setlistarr}></Todolist>
            </div>
        </div>
    )
}

export default Todocontainer