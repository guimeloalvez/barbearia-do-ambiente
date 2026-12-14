import { MdAddCircleOutline } from "react-icons/md";
import Button from "../../components/Button";

export default function Navbar() {
  return (
    <header className="px-5 md:px-20 py-6 flex items-center justify-between border-b border-b-black/10">
      <div className="flex items-center gap-3">
        <img
          src="/barberlogo.png"
          alt="Barbearia do Ambiente"
          className="w-10 h-10 object-contain"
        />

        <div className="flex items-center gap-1 font-black uppercase">
          <p className="text-[#101010]">barbearia</p>
          <p className="text-[#B3122B]">do</p>
          <p className="text-[#101010]">ambiente</p>
        </div>
      </div>

      <nav>
        <ul className="flex items-center gap-5 md:gap-10">
          <li>
            <a href="#inicio" className="text-xs md:text-base text-[#101010]">
              Inicio
            </a>
          </li>

          <li>
            <a href="#funcionalidades" className="text-xs md:text-base text-[#101010]">
              Funcionalidades
            </a>
          </li>

          <li>
            <a href="#contato" className="text-xs md:text-base text-[#101010]">
              Contato
            </a>
          </li>
        </ul>
      </nav>

      <Button
        text={"Agendar"}
        backgroundColor={"bg-[#101010]"}
        textColor={"text-white"}
        fontSize={"text-sm"}
        link=""
      />

      <a href="" className="block md:hidden bg-[#101010] p-1.5 rounded-full">
        <MdAddCircleOutline color="#fff" size={14} />
      </a>
    </header>
  );
}
