import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Header from "./components/Header.tsx"; 
import Footer from './components/Footer.tsx';
import Filter from './components/Filter.tsx';
import Card from './components/Card.tsx';
import Info from './Info.tsx';


createRoot(document.getElementById('root')!).render(
  <StrictMode>
  <div className='flex flex-col bg-[#F4FBFF] h-screen'>
    <Header />
    <main className='flex-1 max-w-[1200px] w-full m-auto'>
      <Filter title="PLANACADEMY!" 
      placeholder="o que procura?"
      />
      <div className='bg-white rounded-md py-2 mt-4'>
        <p className='text-[#00A2F7] font-bold text-center'>Selecione o que deseja</p>
        <div className='grid grid-cols-5 gap-2 mt-3'>
        <Card title='Eventos Da Academia' img='imagem5.png' />
        <Card title='Planos da academia' img='imagem3.png' />
        <Card title='Infomação do Aluno' img='imagem4.png' />
        <Card title='Status do Aluno' img='imagem2.png' />
        <Card title='Infomações gerais' img='imagem1.png' />
        </div>
        
      </div>
         <Info />
      
      </main>
 <Footer />
  </div>
      </StrictMode>,
)
