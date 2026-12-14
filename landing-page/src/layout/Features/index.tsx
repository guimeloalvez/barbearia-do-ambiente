import Card from "../../components/Cards";
import { RxScissors } from "react-icons/rx";
import { PiHairDryer } from "react-icons/pi";
import { LiaUsersSolid } from "react-icons/lia";
import { BsChatSquareDots } from "react-icons/bs";
import { SlClock } from "react-icons/sl";
import { CiAt } from "react-icons/ci";

export default function Features() {
  return (
    <section id="funcionalidades" className="px-20 pb-20">
      <div className="flex flex-col items-center justify-center">
        <div className="gap-2 bg-[#E5E3DF] px-4 py-2.5 rounded-full">
          <p className="text-[#101010] text-sm font-bold">Funcionalidades</p>
        </div>
        <h2 className="mt-6 text-4xl max-w-150 text-center font-black text-[#101010]">
          Tudo que o seu estilo precisa, num só <span className="text-[#B3122B]">lugar</span>
        </h2>

        <p className="mt-6 max-w-150 text-center">
          Do agendamento ao acabamento, a Barbearia do Ambiente cuida de cada
          etapa - pra você chegar, sentar e sair com o visual em dia.
        </p>
      </div>

      <div className="grid grid-cols-3 mt-14 gap-6">
        <Card title="Agendamento online" description="Escolha o dia, o horário e o barbeiro em poucos toques,
sem ligar nem esperar resposta." icon={<RxScissors size={32} color="#B3122B" />} fundo="bg-[#F8E1E1]" />

        <Card title="Serviços" description="Corte, barba, sobrancelha e combos completos,
com valores e duração à vista." icon={<PiHairDryer size={32} color="#101010" />} fundo="bg-[#E5E3DF]" />

        <Card title="Nossa equipe" description="Conheça os barbeiros, veja os estilos de cada um
e agende com o seu preferido." icon={<LiaUsersSolid size={32} color="#B3122B" />} fundo="bg-[#F8E1E1]" />

        <Card title="Chat com o barbeiro" description="Tire dúvidas rápidas por mensagem e combine o
corte antes mesmo de chegar." icon={<BsChatSquareDots size={32} color="#101010" />} fundo="bg-[#E5E3DF]" />

        <Card title="Lembretes" description="Avisos antes do seu horário e sugestão de retorno
para manter o corte sempre em dia." icon={<SlClock size={32} color="#B3122B" />} fundo="bg-[#F8E1E1]" />

        <Card title="Siga nas redes" description="Acompanhe os trabalhos, novidades e promoções
da barbearia no nosso Instagram." icon={<CiAt size={32} color="#101010" />} fundo="bg-[#E5E3DF]" />
      </div>
    </section>
  );
}
