import { useEffect, useState } from "react";
import { z } from "zod"; 


function Formulario({ onCadastrar }) {
  const [nome, setNome] = useState("");
  const [classe, setClasse] = useState("");

  const [herois, setHerois] = useState(() => {
    const dadosSalvos = localStorage.getItem("herois");
    return dadosSalvos ? JSON.parse(dadosSalvos) : [];
  });

  const usuario = z.object({
    nome: z.string().min(3, "O nome deve ter no mínimo 3 letras"),
    classe: z.string().min(3, "A classe deve ter no mínimo 3 letras")
  });

  useEffect(() => {
    localStorage.setItem("herois", JSON.stringify(herois));
    document.title = `Heróis Recrutados: ${herois.length}`;
  }, [herois]);

  function inserirDados(evento) {
    evento.preventDefault();

    const dados = { nome, classe };

    try {
      usuario.parse(dados);

      const novoHeroi = {
        id: Date.now(),
        nome,
        classe
      };

      setHerois((prev) => [...prev, novoHeroi]);

      if (onCadastrar) {
        onCadastrar(nome, classe);
      }

      alert(`Herói ${nome} (${classe}) foi inscrito com sucesso!`);

      setNome("");
      setClasse("");

    } catch (erro) {
      alert(erro.errors[0].message);
    }
  }

  return (
    <div style={{ textAlign: "center", margin: "20px" }}>
      <h1 className="text-2xl font-bold mt-2 mb-2">
        <strong>Cadastrar herói</strong>
      </h1>

      <form onSubmit={inserirDados} >
        <input style={{borderWidth: "1px", margin: "5px", padding: "2px"}}
          type="text"
          placeholder="Nome"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />

        <br />

        <input style={{borderWidth: "1px", margin: "5px", padding: "2px"}}
          type="text"
          placeholder="Classe"
          value={classe}
          onChange={(e) => setClasse(e.target.value)}
        />

        <br />

        <button onClick={onCadastrar} className="w-47 p-2 bg-blue-900 text-white mt-2" >
          Inscrever
        </button>
      </form>

      <div style={{ marginTop: "10px"}}>
        <p><strong>Nome:</strong> {nome}</p>
        <p><strong>Classe:</strong> {classe}</p>
      </div>
    </div>
  );
}

export default Formulario;