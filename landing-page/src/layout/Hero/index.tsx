// import { FaPlus } from "react-icons/fa"
import { Icon } from "@iconify/react";
import { IoMdStar } from "react-icons/io";
import Button from "../../components/Button";

export default function Hero() {
  return (
    <section id="inicio" className="flex flex-col items-center justify-center py-20">
      <div className="flex items-center gap-2 bg-[#E5E3DF] p-2.5 rounded-full">
        <Icon
          icon="fluent-emoji-high-contrast:hair-pick"
          width="18"
          height="18"
          style={{ color: "#101010" }}
        />
        <p className="text-[#101010] text-sm font-bold">
          Por isso tomamos as ruas
        </p>
      </div>

      <h1 className="mt-6 text-5xl max-w-160 font-black text-center text-[#101010]">
        Seu corte, <span className="text-[#B3122B]">do seu jeito</span>
      </h1>

      <p className="mt-6 max-w-120 text-center gap-4">
        Corte, barba e aquele acabamento que faz a diferença. Na Barbearia do
        Ambiente, você encontra um espaço descontraído, atendimento de qualidade
        e o estilo que combina com você.
      </p>

      <div className="mt-6 flex items-center gap-4">
        <Button
          text={"Agendar horário"}
          backgroundColor={"bg-[#B3122B]"}
          textColor={"text-white"}
          fontSize={"text-sm"}
          link=""
          isBorder={false}
        />

        <Button
          text={"Conhecer a barbearia"}
          backgroundColor={"bg-transparent"}
          textColor={"text-[#101010]"}
          fontSize={"text-sm"}
          link=""
          isBorder={true}
          border={"border border-[#CCC9C4]"}
        />
      </div>

      <div className="flex items-center gap-5 mt-8">
        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center">
            <p className="font-bold">500+ </p> {/*<FaPlus size={14} /> */}
          </div>
          <p className="text-[12px]">clientes atendidos</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1">
          <div className="flex items-center">
            <p className="font-bold">4.9 </p>
            <IoMdStar size={14} />
          </div>
          <p className="text-[12px]">avaliação média</p>
        </div>

        <div className="flex flex-col items-center justify-center gap-1">
          <p className="font-bold">Seg–Sáb</p>
          <p className="text-[12px]">atendimento</p>
        </div>
      </div>
    </section>
  );
}
