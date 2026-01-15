
import Todoitem from "./Todoitem"

function Todolist(props) {

    const listarr = props.listarr
    const setlistarr = props.setlistarr

    return (

        <div className="bg-[#BDB4EA] border rounded-md p-2 flex-grow">
                <h1 className="text-2xl font-medium">Today's Activity</h1>
                

                {
                    listarr.length===0?<p>You haven't added any activity yet</p>:""
                }
                {
                    listarr.map(function(item,index){

                        return <Todoitem id={item.id} item={item} index={index} listarr={listarr} setlistarr={setlistarr}></Todoitem>
                    })
                }
                
            </div>
    )
}

export default Todolist