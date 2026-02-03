import React, { useEffect, useState } from "react";
import "./Home.css";
import { useNavigate } from "react-router-dom";


const Home = () => {
  const [search, setSearch] = useState("");
  const [labs, setLabs] = useState([
    { id: 1, name: "Loly", points: 8, difficulty: "Intermediate", ip: null },
    { id: 2, name: "Inclusiveness", points: 5, difficulty: "Easy", ip: null },
    { id: 3, name: "Gitroot", points: 10, difficulty: "Hard", ip: null },
    { id: 4, name: "ICMP", points: 8, difficulty: "Intermediate", ip: null },
    { id: 5, name: "Funbox", points: 8, difficulty: "Intermediate", ip: null },
    { id: 6, name: "DC-1", points: 5, difficulty: "Easy", ip: null }
  ]);
  const navigater = useNavigate();
 
  useEffect(() =>{
    const token = localStorage.getItem("token");

    if(!token){
        return navigater("/");
    }

    const verifyToken = async() =>{
        try{
            const res = await fetch("http://localhost:5000/api/verify",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({token})
            })
            if(res.status !== 200){
                localStorage.removeItem("token");
                navigater("/");
            }
        }catch(err){
            navigater("/");
            console.log(err);
            
        }
    }

    verifyToken();
  },[navigater]);


  const startLab = async (id) => {
  try {
    const res = await fetch("http://localhost:5000/api/start-lab", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ labId: id })
    });

    const data = await res.json();

    setLabs(
      labs.map((lab) =>
        lab.id === id
          ? { ...lab, ip: data.ip }
          : lab
      )
    );

  } catch (err) {
    console.log(err);
  }
};


  const filteredLabs = labs.filter((lab) =>
    lab.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="labs-container">
      <div className="labs-header">
        <h2>CTF Labs</h2>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <table className="labs-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Points</th>
            <th>Difficulty</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {filteredLabs.map((lab) => (
            <tr key={lab.id}>
              <td className="lab-name">🐧 {lab.name}</td>
              <td>{lab.points}</td>
              <td className={lab.difficulty.toLowerCase()}>
                {lab.difficulty}
              </td>
              <td>
                {lab.ip ? (
                  <span className="ip">{lab.ip}</span>
                ) : (
                  <button onClick={() => startLab(lab.id)}>Start</button>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Home;
