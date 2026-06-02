import { useState } from "react";
import { SearchAlert } from 'lucide-react';
import { Hand } from 'lucide-react';


const Info = () => {
    
      const[show, setShow] = useState(false);

       return ( 
    
    <div className="mt-6 items-center flex w-full justify-between">
    <div className="flex flex-col gap-2 text-[#00A2F7]">
        <p className="font-bold ">
            Saúde em primeiro lugar</p>
        <p className="w-[700px] text-sm">
            O corpo alcança o que a mente acredita</p>
       <div className="flex items-center gap-4">
         <button 
         className="w-[180px] h-[38px] bg-[#00A2F7] text-white rounded-md cursor-pointer flex justify-center items-center gap-2 hover:opacity-90"
        onClick={() => setShow(!show)}>
            
            <SearchAlert  size={18}/>
            {show ? "Ver menos" : "Ver mais"}
            </button>

           {show && (
  <a
    href="https://www.youtube.com/watch?v=S4TALNGsr-o"
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-center gap-2 cursor-pointer text-blue-500 hover:underline"
  >
    <Hand />
    Clique aqui
  </a>
)}
           
       </div>
       
    </div>
    <div className="text-[#00A2F7] flex flex-col bg-white rounded-md gap-1 p-2 ">
        <p className="font-bold text-md">
            Suporte
            </p>
        <p className="text-sm">Entre em contato com o suporte</p>
        <button className="cursor-pointer w-36 border py-1 rounded-md ">
           Fale Conosco
            </button>
    </div>

    </div>); 
};

export default Info; 