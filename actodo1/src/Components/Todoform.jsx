import { useState } from "react"

function Todoform(props) {

    const listarr = props.listarr
    const setlistarr = props.setlistarr

    const [newitem,setnewitem] = useState("")

    function handlechange(event) {

        setnewitem(event.target.value)
    }

    function additem() {

        setlistarr([...listarr,{id:listarr.length+1,activity:newitem}])
        setnewitem("")

    }

    return (

        <div className="flex flex-col gap-3">
                <h1 className="text-2xl font-medium">Manage activities</h1>
                <div>
                <input value={newitem} onChange={handlechange} type="text" className="border border-black p-1" placeholder="Next Activity?"></input>
                <button onClick={additem} className="bg-black text-white p-1 border border-black">Add</button>
                </div>
            </div>
    )
}

export default Todoform