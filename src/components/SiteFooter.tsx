import { useCallback } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Instagram, Linkedin } from "lucide-react";

const companyLinks = [
  { label: "Início", target: "hero" },
  { label: "Serviços", target: "servicos" },
  { label: "IA", target: "nichos" },
  { label: "AI Academy", target: "treinamento" },
  { label: "Sobre", target: "carreiras" },
];

const socialLinks = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/simpli.inovacao/",
    Icon: Instagram,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/simpli-inovacao-digital/",
    Icon: Linkedin,
  },
];

const contactInfo = [
  { label: "contato@simpli.ia.br", href: "mailto:contato@simpli.ia.br" },
  { label: "+55 (81) 97506-2426", href: "tel:+5581975062426" },
  { label: "Recife, PE - Brasil" },
];

const SiteFooter = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleSectionClick = useCallback(
    (event: React.MouseEvent, target: string) => {
      event.preventDefault();
      if (location.pathname !== "/") {
        navigate(`/#${target}`);
        return;
      }
      const el = document.getElementById(target);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [location.pathname, navigate],
  );

  return (
    <footer className="border-t border-white/10 bg-[#0b1711] px-4 py-8 sm:px-6 sm:py-10 md:px-10 md:py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 sm:gap-8 md:flex-row md:items-start md:justify-between">
        <div className="max-w-sm">
          <img
            src="/logonome-branca-cortada.webp"
            alt="Simpli logo"
            className="h-10 w-auto"
            loading="lazy"
          />
          <p className="mt-3 text-sm text-white/70">
            Consultoria e tecnologia de ponta para transformação digital.
          </p>
          <div className="mt-4 flex items-center gap-1.5">
            {socialLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target="_blank"
                rel="noreferrer"
                className="flex min-h-[44px] min-w-[44px] h-10 w-10 items-center justify-center text-white/80 transition active:scale-95 hover:text-white touch-manipulation"
              >
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-6 text-sm text-white/70 md:grid-cols-2">
          <div>
            <h4 className="text-base font-semibold text-white">Empresa</h4>
            <div className="mt-2 flex flex-col gap-1.5">
              {companyLinks.map((link) => (
                <Link
                  key={link.label}
                  to={`/#${link.target}`}
                  onClick={(e) => handleSectionClick(e, link.target)}
                  className="min-h-[36px] flex items-center transition active:opacity-70 hover:text-white touch-manipulation"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/edicao-de-video-com-ia"
                className="min-h-[36px] flex items-center transition active:opacity-70 hover:text-white touch-manipulation"
              >
                Curso de edição de vídeo com IA
              </Link>
            </div>
          </div>
          <div>
            <h4 className="text-base font-semibold text-white">Contato</h4>
            <div className="mt-2 flex flex-col gap-1.5">
              {contactInfo.map((item) =>
                item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    className="min-h-[36px] flex items-center transition active:opacity-70 hover:text-white touch-manipulation"
                  >
                    {item.label}
                  </a>
                ) : (
                  <span key={item.label}>{item.label}</span>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-8 max-w-6xl border-t border-white/5 pt-5 text-xs text-white/50">
        © {new Date().getFullYear()} Simplí. Todos os direitos reservados.
      </div>
    </footer>
  );
};

export default SiteFooter;
