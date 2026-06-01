import { Search } from 'lucide-react';

type FilterProps = {
  title: string;
  placeholder?: string;
  query: string;
  onQueryChange: (value: string) => void;
}

function Filter({ title, placeholder, query, onQueryChange }: FilterProps) {
  return (
    <div className="flex flex-col items-center text-2xl mt-10">
      <p className="font-bold text-[#00A2F7]">{title}</p>
      <p className="text-xs text-[#00A2F7]">
        Quem é aluno tem benefícios exclusivos para curtir essa experiência
      </p>
      <div className="flex gap-2 items-center mt-2">
        <input
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={e => onQueryChange(e.target.value)}
          className="bg-white border-[#F2F2F2] rounded-md w-[615px] h-[35px] text-xs px-2"
        />
        <div className="h-[35px] w-[35px] flex justify-center items-center rounded-sm bg-[#E1F4FF]">
          <Search size={18} className="text-[#00A2F7] cursor-pointer" />
        </div>
      </div>
    </div>
  );
}

export default Filter;