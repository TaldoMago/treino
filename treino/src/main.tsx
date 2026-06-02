import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from "./components/Header.tsx"; 
import Footer from './components/Footer.tsx';
import Filter from './components/Filter.tsx';
import Card from './components/Card.tsx';
import Info from './Info.tsx';

const cards = [
  {
    title: 'Eventos Da Academia',
    img: 'imagem5.png',
    descricao: 'Confira os próximos eventos da academia.'
  },
  {
    title: 'Planos da academia',
    img: 'imagem3.png',
    descricao: 'Veja os planos disponíveis e seus valores.'
  },
  {
    title: 'Infomação do Aluno',
    img: 'imagem4.png',
    descricao: 'Dados cadastrais do aluno.'
  },
  {
    title: 'Status do Aluno',
    img: 'imagem2.png',
    descricao: 'Situação da matrícula e pagamentos.'
  },
  {
    title: 'Infomações gerais',
    img: 'imagem1.png',
    descricao: 'Informações gerais da academia.'
  },
];

function App() {
  const [query, setQuery] = useState('');

  const [cardSelecionado, setCardSelecionado] = useState<
  (typeof cards)[0] | null
>(null);
  
  const filtered = cards.filter(card =>
    card.title.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className='flex flex-col bg-[#F4FBFF] h-screen'>
      <Header />
      <main className='flex-1 max-w-[1200px] w-full m-auto'>
        <Filter
          title="PLANACADEMY!"
          placeholder="o que procura?"
          query={query}
          onQueryChange={setQuery}
        />
        <div className='bg-white rounded-md py-2 mt-4'>
          <p className='text-[#00A2F7] font-bold text-center'>Selecione o que deseja</p>
          <div className='grid grid-cols-5 gap-2 mt-3'>
            {filtered.map(card => (
              <Card
              Onbuscar={() => setCardSelecionado(card)}
              key={card.title} title={card.title} img={card.img} />
            ))}
          </div>
        </div>
        {cardSelecionado && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
    <div className="bg-white p-6 rounded-lg w-96">

      <h2 className="text-xl font-bold text-[#00A2F7]">
        {cardSelecionado.title}
      </h2>

      <p className="mt-3">
        {cardSelecionado.descricao}
      </p>

      <button
        className="bg-red-500 text-white px-4 py-2 rounded mt-4 cursor-pointer"
        onClick={() => setCardSelecionado(null)}
      >
        Fechar
      </button>

            </div>

          </div>
        )}
        <Info />
      </main>
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);