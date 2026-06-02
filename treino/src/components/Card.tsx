type Cardprops = {
    title: string;
    img: string;
    Onbuscar: () => void;
}

const Card = ({title, img, Onbuscar}: Cardprops) => {
    return (
    
    <div className="border w-full p-4 rounded-md border-[#00A2F7] flex flex-col">
       <div className="flex justify-center items-center flex-1">
         <img src={img} className="w-32 mx-auto" alt="" />
       </div>
        <p className="text-[#00A2f7] font-bold text-sm mt-4">{title}</p>

        <button 
        onClick={Onbuscar}
        className=" bg-[#00A2F7] text-white w-full text-shadow-mauve-300 py-1 rounded-sm cursor-pointer mt-1 hover:bg-blue-600">Buscar
            
        </button>
    </div>
    
    );

};

   export default Card;

