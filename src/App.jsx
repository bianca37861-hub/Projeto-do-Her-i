import { useState } from 'react';
import Card from './components/Card';
import Formulario from './components/Formulario';

import arqueira from './assets/avatar/arqueira.png';
import guerreiro from './assets/avatar/guerreiro.png';
import mage from './assets/avatar/mage.png';

function App() {

  const [listaHerois, setListaHerois] = useState([
    {
      id: 1,
      nome: 'Arthemis',
      classe: 'Arqueira',
      imagem: arqueira,
      status: 'online',
      ativo: true,
    },
    {
      id: 2,
      nome: 'Grog',
      classe: "Guerreiro",
      imagem: guerreiro,
      status: 'ausente',
      ativo: true,
    },
    {
      id: 3,
      nome: 'Elora',
      classe: 'Maga',
      imagem: mage,
      status: 'offline',
      ativo: true,
    }
  ]);

  function adicionarHeroi(novoHeroi) {
    setListaHerois([...listaHerois, novoHeroi]);
  }

  function excluirHeroi(id) {
    const novaLista = listaHerois.filter(heroi => heroi.id !== id);
    setListaHerois(novaLista);
  }

  const containerStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    fontFamily: 'sans-serif'
  };

  return (
    <>
      <div style={{ textAlign: 'center' }}>
        <h1 className='text-4xl font-bold'>Seleção de Heróis</h1>
      </div>

      <div style={{ textAlign: 'center' }}>
        <h1 className='text-2xl font-bold'>Recrute seu time</h1>

        <div style={{ textAlign: 'center' }}>

          <button 
            className="w-40 text-center p-2 bg-green-900 text-white shadow-2xl border" onClick={() => adicionarHeroi({
              id: Date.now(),
              nome: 'Arthemis',
              classe: 'Arqueira',
              imagem: arqueira,
              status: 'online',
              ativo: true,
            })}
          >
            Arqueira
          </button>

          <button 
            className="w-40 text-center p-2 bg-red-900 text-white shadow-2xl border" onClick={() => adicionarHeroi({
              id: Date.now(),
              nome: 'Grog',
              classe: 'Guerreiro',
              imagem: guerreiro,
              status: 'ausente',
              ativo: true,
            })}
          >
            Grog
          </button>

          <button 
            className="w-40 text-center p-2 bg-blue-900 text-white shadow-2xl border" onClick={() => adicionarHeroi({
              id: Date.now(),
              nome: 'Elora',
              classe: 'Maga',
              imagem: mage,
              status: 'offline',
              ativo: true,
            })}
          >
            Elora
          </button>

        </div>

        <div style={containerStyle}>
          {listaHerois.map((heroi) => (
            <Card key={heroi.id} heroi={heroi} onExcluir={excluirHeroi}
            />
          ))}
        </div>

      </div>
      <Formulario/>
    </>
  );
}

export default App;

