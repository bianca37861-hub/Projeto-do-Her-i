import { useState } from "react";
import StatusBadge from "./StatusBadge";

function Card({ heroi, onExcluir }) {

  const handleRecrutar = () => {
    alert(`Herói ${heroi.nome} foi recrutado com sucesso!`);
  }

  const [processo, setProcesso] = useState(0);
  const [nivel, setNivel] = useState(1);

  function aumentar() {
    let novoProcesso = processo + 10;

    if (novoProcesso >= 100) {
      setProcesso(0);
      setNivel(nivel + 1);
    } else {
      setProcesso(novoProcesso);
    }
  }

  function patente() {
    if (nivel >= 5 && nivel < 10) {
      return "#cd7f32";
    } else if (nivel >= 10 && nivel < 20) {
      return "silver";
    } else if (nivel >= 20) {
      return "#EFB810";
    } else {
      return "white";
    }
  }

  const xp = {
    height: "100%",
    width: `${processo}%`,
    backgroundColor: "black",
    transition: "width 0.3s ease",
    borderRadius: "10px"
  }

  const barra = {
    width: "100%",
    height: "20px",
    backgroundColor: "white",
    border: "1px solid black",
    borderRadius: "10px",
    overflow: "hidden"
  }

  const cardStyle = {
    border: '1px solid #ddd',
    borderRadius: '12px',
    padding: '16px',
    margin: '10px',
    boxShadow: '0 4px 8px rgba(0, 0 , 0.1)',
    textAlign: 'center',
    width: '200px',
    backgroundColor: patente()
  };


  
  return(
    <div style={cardStyle}>

      <div className="flex justify-center mb-4">
        <StatusBadge tipo={heroi.status} />
      </div>

      <img 
        src={heroi.imagem} 
        alt={heroi.nome} 
        style={{ width: "100%", borderRadius: '8px' }} 
      />

      <h2>{heroi.nome}</h2>
      <p>Classe: {heroi.classe}</p>
      <p>Nível: {nivel}</p>

      <br />
      <button 
        className="w-full text-center p-2 bg-blue-900 text-white rounded-2xl shadow-2xl border" 
        onClick={handleRecrutar}
      >
        Recrutar
      </button>

      <br /><br />

      <button 
        className="w-full text-center p-2 bg-green-900 text-white rounded-2xl shadow-2xl border" 
        onClick={aumentar}
      >
        Experiência
      </button>

      <br /><br />

      <button 
        className="w-full text-center p-2 bg-red-900 text-white rounded-2xl shadow-2xl border" 
        onClick={() => onExcluir(heroi.id)}
      >
        Excluir
      </button>

      <br /><br />

      <div style={barra}>
        <div style={xp}></div>
      </div>

    </div>
  );
}

export default Card;