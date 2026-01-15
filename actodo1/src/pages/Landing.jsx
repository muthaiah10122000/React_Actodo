import { useState } from 'react'
import Header from '../Components/Header'
import Card from "../Components/card"
import Todocontainer from '../Components/Todocontainer'
import { useLocation } from 'react-router-dom'

function App() {

    const data = useLocation()

  return (
   <div className='bg-black p-10'>
    <div className='bg-[#EFEFEF] p-10 border rounded-md '>
      {console.log(data.state.user)}
      <Header name={data.state.user}></Header>
      <div className='flex justify-between gap-7 my-5 flex-wrap'>
      <Card bgcolor={"#8272DA"} title={"23"} subtitle={"Chennai"}></Card>
      <Card bgcolor={"#FD6663"} title={"December 20"} subtitle={"14:23:08"}></Card>
      <Card bgcolor={"#FCA201"} title={"Built using"} subtitle={"React"}></Card>
      </div>
      <Todocontainer></Todocontainer>

    </div>
   </div>
  )
}

export default App