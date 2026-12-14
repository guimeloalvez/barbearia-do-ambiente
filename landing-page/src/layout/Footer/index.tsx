import { FaInstagram, FaWhatsapp } from "react-icons/fa";
import { RxScissors } from "react-icons/rx";

export default function Footer() {
  return (
    <footer
      id="contato"
      className="bg-[#101010] px-5 md:px-20 pt-14 pb-5 text-white"
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16">
        <div>
          <div className="flex items-center gap-2 font-black uppercase">
            <RxScissors size={20} color="#B3122B" />
            <p>
              barbearia <span className="text-[#B3122B]">do</span> ambiente
            </p>
          </div>

          <p className="text-[#999999] text-sm leading-5 max-w-65 mt-5">
            Corte, barba e acabamento num espaço descontraído, com atendimento
            de qualidade.
          </p>
        </div>

        <div>
          <p className="font-semibold text-sm mb-5">NAVEGAÇÃO</p>

          <div className="flex flex-col gap-4">
            <a
              href="#inicio"
              className="text-[#999999] text-sm hover:text-white transition-colors"
            >
              Início
            </a>

            <a
              href="#funcionalidades"
              className="text-[#999999] text-sm hover:text-white transition-colors"
            >
              Funcionalidades
            </a>

            <a
              href="#contato"
              className="text-[#999999] text-sm hover:text-white transition-colors"
            >
              Contato
            </a>
          </div>
        </div>

        <div>
          <p className="font-semibold text-sm mb-5">CONTATO</p>

          <div className="flex flex-col gap-4">
            <p className="text-[#999999] text-sm">contato@barbeariadoambiente.com</p>

            <p className="text-[#999999] text-sm">(48) 99999-0000</p>

            <p className="text-[#999999] text-sm">Seg–Sáb, 9h às 19h</p>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 mt-12 pt-5 flex flex-col md:flex-row items-center justify-between gap-5">
        <p className="text-[#777777] text-xs">
          © 2026 Barbearia do Ambiente. Todos os direitos reservados.
        </p>

        <div className="flex items-center gap-2">
          <a
            href="#"
            aria-label="Instagram"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#999999] hover:text-white hover:border-white/30 transition-all"
          >
            <FaInstagram size={16} />
          </a>

          <a
            href="#"
            aria-label="WhatsApp"
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[#999999] hover:text-white hover:border-white/30 transition-all"
          >
            <FaWhatsapp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
