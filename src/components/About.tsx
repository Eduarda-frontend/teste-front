import projetos from '@/assets/projetos.svg';
import brush from '@/assets/brush.svg';
import atr from '@/assets/atr.svg';
import chess from '@/assets/chess.svg';

const Services = () => {
  const about = [
    {
      icon: <img src={projetos} alt="Icone dev"/>,
      title: "Projetos únicos"
    },
    {
      icon:   <img src={brush} alt="Icone brush"/>,
      title: "Criatividade"
    },
    {
      icon: <img src={chess} alt="Icone chess" />,
      title: "Estratégia"
    },
    {
      icon: <img src={atr} alt="Icone atr" />,
      title: "Colaboração",
    }
  ];

  return (
    <section className="grid md:grid-cols-2 lg:grid-cols-2 gap-8 p-12 md:p-24  bg-gray-100 min-h-screen order-2 md:order-1">
       <ul className="grid grid-cols-2 gap-8 order-2 md:order-1 justify-self-ender">
          {about.map((about) => (
              <li>
                <div className="inline-flex items-center justify-center w-16 h-16 mb-6 text-white">
                  {about.icon}
                </div>
                <h3 className="text-2xl lg:text-4xl w-16 font-urbanist font-semibold mb-4 text-gray-600">
                  {about.title}
                </h3>
              </li>
          ))}
        </ul>

      <div className="container mx-auto p-0 lg:px-14 order-1 md:order-1">

          <h2 className="text-[55px] font-urbanist font-black mb-4 text-primary-foreground leading-none">
          Na Orbz a criatividade encontra a tecnologia
          </h2>       
          <p className="text-gray-600 mb-16 lg:mb-0 pe-5 font-urbanist text-2xl">
            Somos uma <strong>equipe apaixonada</strong> por <strong>transformar</strong> conceitos em experiências digitais inesquecíveis. <strong>Combinando design criativo, desenvolvimento habilidoso e estratégia digital inteligente</strong>, estamos aqui para transform ar suas ideias em realidade digital.
          </p>
      </div>
    </section>
  );
};

export default Services;