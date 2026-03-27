import React from 'react'
import '../styles/Card.css'
import { CircleUserRound } from 'lucide-react'
import api from '../services/api'
import { useEffect, useState, } from 'react'


function Card() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      try {
        const response = await api.get("/usuarios");
        setUsers(response.data.data);
      } catch (error) {
        console.error("Erro ao buscar usuários:", error);
      }
    }

    getUsers();
  }, []);

  console.log("Card renderizou");
console.log(users);
  return (
    <div className='container-card'>
    {users.map((user) => (
       <div key={user.id} className='cards'>
        <div className='card-top'>
          <CircleUserRound size={40} color="#FFF" />

          <div className='info'>
            <p>Nome: <span>{user.nome}</span></p>
            <p>Cargo: <span>{user.cargo}</span></p>
          </div>
        </div>

        <div className='card-message'>
          <p>Mensagem: <span>{user.mensagem}</span></p>
        </div>
      </div>
      ))}
    </div>
   
     
  )
}

export default Card