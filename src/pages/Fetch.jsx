import React, { useEffect, useState } from 'react'
import axios from 'axios'

const Fetch = () => {
    const [number, setnum] = useState(0)
    const [name, setname] = useState('nony')
    const [allUsers, setallUsers] = useState([])
    const [searchTerm, setSearchTerm] = useState('')

    useEffect(() => {
        console.log("use effect ran")

        const makeRequest = async () => {
            try {
                let data = await axios.get("https://jsonplaceholder.typicode.com/users")
                console.log(data.data);
                setallUsers(data.data)
            } catch (error) {
                console.error(error)
            }
        }

        makeRequest()
    }, [name])

    // Filter users based on search term
    const filteredUsers = allUsers.filter((user) => {
        const search = searchTerm.toLowerCase()
        return (
            user.name.toLowerCase().includes(search) ||
            user.email.toLowerCase().includes(search) ||
            user.phone.includes(search) ||
            user.id.toString().includes(search)
        )
    })

    return (
        <>
            <div className="container py-4">

                {/* Search Bar */}
                <div className="mb-4">
                    <input 
                        type="text" 
                        className="form-control" 
                        placeholder="Search by name, email, phone, or ID..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>

                {/* Buttons */}
                <div className="mb-4">
                    <button className='btn btn-dark me-2' onClick={() => setname("josh")}>{name}</button>
                    <button className='btn btn-dark' onClick={() => setnum(number + 1)}>{number}</button>
                </div>

                {/* User Cards Grid */}
                <div className="d-flex flex-wrap gap-3">
                    {filteredUsers.map((user, index) => (
                        <div className="card" key={user.id} style={{width: "18rem"}}>
                            <img src="..." className="card-img-top" alt="..." />
                            <div className="card-body">
                                <h5 className="card-title">{user.name}</h5>
                                <p className="card-text">
                                       {user.name}<br/>
                                    📧 {user.email}<br/>
                                    📞 {user.phone}<br/>
                                    🌐 {user.website}<br/>
                                    📍 {user.address.city}<br/>
                                    🏢 {user.company.name}
                                </p>
                                <a href="#" className="btn btn-primary">Go somewhere</a>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </>
    )
}

export default Fetch