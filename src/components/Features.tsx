import { Card } from "@/components/ui/card";
import build from '@/assets/build.svg';
import actionKey from '@/assets/action_key.svg';
import search from '@/assets/sync_saved_locally.svg';

const Features = () => {
  const features = [
    {
      icon: <img src={search} alt="Icone Lupa"/>,
      title: "Sites personalizados",
      description: "Criamos sites sob medida que refletem a essência da sua marca."
    },
    {
      icon:   <img src={actionKey} alt="Icone chave de fendas"/>,
      title: "SEO",
      description: "Maximizamos a visibilidade da sua marca nos resultados de pesquisa, aumentando o tráfego e as conversões. "
    },
    {
      icon: <img src={build} alt="Icone descktop" />,
      title: "Manutenção e Suporte",
      description: "Estamos aqui para garantir que seu site permaneça atualizado, seguro e funcionando sem problemas, para que você possa focar no crescimento do seu negócio.",
      color: "text-white bg-gradient-primary"
    }
  ];

  return (
    <section className="py-24 bg-gray-100 min-h-screen">
      <div className="container mx-auto px-10 lg:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-7xl font-urbanist font-black mb-4 text-primary-foreground">
              O que nós fazemos
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 ">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className={`${feature.color} p-8 hover:shadow-card transition-all duration-300 hover:-translate-y-2 border-0`}
            >
              <div className="inline-flex items-center justify-center w-16 h-16 mb-6 text-white">
                {feature.icon}
              </div>
              <h3 className={`${feature.color ? "text-white" : ""} text-xl lg:text-2xl font-black mb-4 text-primary-foreground`}>
                {feature.title}
              </h3>
              <p className={`${feature.color ? "text-white" : "text-gray-600"} pe-5 text-base`}>
                {feature.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;