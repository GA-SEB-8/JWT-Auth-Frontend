import { useState, useEffect } from 'react'
import axios from 'axios'

function Pets() {
    const [pets, setPets] = useState(null)
    const [errors, setErrors] = useState('')

    async function fetchData() {
        const token = localStorage.getItem('token')
        if (!token) return

        try {
            const res = await axios.get('http://localhost:3000/pets', {
                headers: { Authorization: `Bearer ${token}` }
            })
            setPets(res.data)
        } catch (err) {
            setErrors('Unauthorized or error fetching data')
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    if (!pets) return <p>No data yet (login first)</p>
    return (
        <>
            <ul>
                {
                    pets.map(pet => {
                        return <li>{pet.name}</li>
                    })
                }
            </ul>
            <p style={{color: 'darkred'}}>{errors}</p>
        </>

    )
}

export default Pets