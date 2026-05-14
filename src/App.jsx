import { useState, useEffect } from "react";
import "./App.css";

// LOGIN
function Login({ setLogado }) {
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");

  function login() {
    fetch("http://localhost:3001/login", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({ usuario, senha })
    })
    .then(res => res.json())
    .then(data => {
      if (data.sucesso) setLogado(true);
      else alert("Login inválido");
    });
  }

  return (
    <div className="center">
      <div className="card">
        <h2>Login</h2>
        <input className="input" placeholder="Usuário" onChange={e=>setUsuario(e.target.value)} />
        <input type="password" className="input" placeholder="Senha" onChange={e=>setSenha(e.target.value)} />
        <button className="botao" onClick={login}>Entrar</button>
      </div>
    </div>
  );
}

// DASHBOARD
function Dashboard({ setTela }) {
  return (
    <div className="center">
      <div className="menu">
        <h2>Santuario Animal</h2>
        <button onClick={()=>setTela("cadastro")}>Cadastro de Animal</button>
        <button onClick={()=>setTela("consulta")}>Consulta de Animais</button>
        <button onClick={()=>setTela("vacina")}>Gerenciamento de Vacinas</button>
        <button onClick={()=>setTela("agenda")}>Agenda</button>
      </div>
    </div>
  );
}

// CADASTRO
function Cadastro({ setTela }) {
  const [dados, setDados] = useState({
    nome: "",
    especie: "",
    raca: "",
    sexo: "",
    data_nascimento: "",
    pelagem_cor: "",
    peso: "",
    condicao_chegada: "",
    observacoes: ""
  });

  function handleChange(e) {
    setDados({ ...dados, [e.target.name]: e.target.value });
  }

  function salvar() {
    // ✅ VALIDAÇÕES
    if (!dados.nome || !dados.especie) {
      alert("Preencha Nome e Espécie");
      return;
    }

    if (dados.peso && isNaN(dados.peso)) {
      alert("Peso deve ser um número");
      return;
    }

    // ✅ GARANTE FORMATO NUMÉRICO
    const dadosTratados = {
      ...dados,
      peso: dados.peso ? parseFloat(dados.peso) : null
    };

    fetch("http://localhost:3001/animal", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(dadosTratados)
    })
      .then((res) => {
        if (!res.ok) throw new Error("Erro no servidor");
        return res.text();
      })
      .then((msg) => {
        alert("Animal cadastrado com sucesso!");
        limpar();
      })
      .catch((err) => {
        console.error("Erro:", err);
        alert("Erro ao cadastrar");
      });
  }

  function limpar() {
    setDados({
      nome: "",
      especie: "",
      raca: "",
      sexo: "",
      data_nascimento: "",
      pelagem_cor: "",
      peso: "",
      condicao_chegada: "",
      observacoes: ""
    });
  }

  return (
    <div className="page">
      <div className="center">
        <div className="card_cadastro">
          <h2 className="titulo">CADASTRO DE ANIMAIS</h2>

          <div className="form-grid">
            {/* COLUNA ESQUERDA */}
            <div className="coluna">
              <input className="input" name="nome" placeholder="Nome" value={dados.nome} onChange={handleChange} />
              <input className="input" name="especie" placeholder="Espécie" value={dados.especie} onChange={handleChange} />
              <input className="input" name="raca" placeholder="Raça" value={dados.raca} onChange={handleChange} />
              <input className="input" name="sexo" placeholder="Sexo" value={dados.sexo} onChange={handleChange} />
              <input className="input" type="date" name="data_nascimento" value={dados.data_nascimento} onChange={handleChange} />
              <input className="input" name="observacoes" placeholder="Observações" value={dados.observacoes} onChange={handleChange} />
            </div>

            {/* COLUNA DIREITA */}
            <div className="coluna">
              <input className="input" name="pelagem_cor" placeholder="Pelagem/Cor" value={dados.pelagem_cor} onChange={handleChange} />
              <input className="input" type="number" name="peso" placeholder="Peso" value={dados.peso} onChange={handleChange} />

              <textarea
                className="textarea grande"
                name="condicao_chegada"
                placeholder="Condição de chegada"
                value={dados.condicao_chegada}
                onChange={handleChange}
              />
            </div>
          </div>

          {/* BOTÕES */}
          <div className="botoes">
            <button className="cancelar" onClick={() => setTela("dashboard")}>
              Cancelar
            </button>

            <button className="botao" onClick={salvar}>
              Salvar Animal
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
// CONSULTA
function Consulta({ setTela }) {
  const [lista, setLista] = useState([]);

  function carregar() {
    fetch("http://localhost:3001/animais")
    .then(res=>res.json())
    .then(setLista);
  }

  useEffect(()=>{carregar();},[]);

  return (
    <div className="page">
      <h2>Consulta</h2>

      <table className="tabela">
        <thead>
          <tr><th>Nome</th><th>Espécie</th></tr>
        </thead>
        <tbody>
          {lista.map(a=>(
            <tr key={a.id_animal}>
              <td>{a.nome}</td>
              <td>{a.especie}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={()=>setTela("dashboard")}>Voltar</button>
    </div>
  );
}

// VACINA (simples)
function Vacina({ setTela }) {
  return (
    <div className="page">
      <h2>Vacinas</h2>
      <p>Em desenvolvimento</p>
      <button onClick={()=>setTela("dashboard")}>Voltar</button>
    </div>
  );
}

// AGENDA
function Agenda({ setTela }) {
  return (
    <div className="page">
      <h2>Agenda</h2>
      <p>Em desenvolvimento</p>
      <button onClick={()=>setTela("dashboard")}>Voltar</button>
    </div>
  );
}

// APP
export default function App() {
  const [logado, setLogado] = useState(false);
  const [tela, setTela] = useState("dashboard");

  if (!logado) return <Login setLogado={setLogado} />;

  if (tela === "dashboard") return <Dashboard setTela={setTela}/>;
  if (tela === "cadastro") return <Cadastro setTela={setTela}/>;
  if (tela === "consulta") return <Consulta setTela={setTela}/>;
  if (tela === "vacina") return <Vacina setTela={setTela}/>;
  if (tela === "agenda") return <Agenda setTela={setTela}/>;
}