import React from 'react'
import { useNavigate } from 'react-router-dom'

const NotFound = () => {
    const Navigate = useNavigate()
  return (
    <div>

        <h1>The user dey carry me go where i no know</h1>

        <button className='btn btn-dark' onClick={()=>Navigate('/', {replace:true})}>Go Back Home</button>
    </div>
  )
}

export default NotFound