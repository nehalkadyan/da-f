import { useState, useEffect } from 'react'
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);

  const getUser = async() => {
    try{
      const res = await axios.get("https://da-b-v52q.vercel.app/api/get-user");

      setUsers(res.data.user)
    }catch(err){
      console.log("err", err.message)
    }
  }

  useEffect(() => {
    getUser()
  }, [])

  return (
    <>
      {
        users.map((item, idx) => (
          <div>{item.username}</div>
        ))
      }
    </>
  )
}

export default App
