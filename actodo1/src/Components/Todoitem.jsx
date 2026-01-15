function Todoitem(props) {

    const listarr = props.listarr
    const setlistarr = props.setlistarr

    function handledelete(deleteid) {

        var temparr = listarr.filter(function(item){
            if(item.id === deleteid) {

                return false
                console.log(deleteid)
            }
            else {
                return true
            }
        })

        setlistarr(temparr)
    }

    return (
        <div className="flex justify-between">
            <p>{props.index+1}.{props.item.activity}</p>
            <button className="text-red-500" onClick={()=>handledelete(props.id)}>Delete</button>
        </div>
    )
}

export default Todoitem