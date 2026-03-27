import React, { useState } from 'react'
import api from '../services/api';
import '../styles/Form.css'

function Form() {
  const [nome, setNome] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [cargo, setCargo] = useState('');
  const [senha, setSenha] = useState('');

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await api.post('/usuarios', {
        nome,
        mensagem,
        cargo,
        senha, 
      });

      console.log("Usuário criado!");

      setNome('');
      setMensagem('');
      setCargo('');

    } catch (error) {
      console.error("Erro ao criar usuário:", error);
    }
  }

  return (
    <div className="form-container">
      <h1>Cadastro de Usuários</h1>

      <form onSubmit={handleSubmit} className='form-style'>
        <input
          type="text"
          value={nome}
          placeholder='Nome'
          onChange={e => setNome(e.target.value)}
        />

        <input
          type="text"
          value={mensagem}
          placeholder='Mensagem'
          onChange={e => setMensagem(e.target.value)}
        />

        <input
          type="text"
          placeholder='Cargo'
          value={cargo}
          onChange={e => setCargo(e.target.value)}
        />

        <input
          type="password"
          placeholder='Senha'
          value={senha}
          onChange={e => setSenha(e.target.value)}
        />

        <button className="form-button" type="submit">
          Enviar
        </button>
      </form>
    </div>
  );
}

export default Form;