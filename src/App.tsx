import { useEffect, useState } from "react";

const whatsappLink =
  "https://wa.me/5511945008616?text=Olá!%20Gostaria%20de%20agendar%20um%20horário%20no%20Studio%20Jullia%27s.";

const instagramHighlightLink =
  "https://www.instagram.com/s/aGlnaGxpZ2h0OjE3ODY2OTg0NjgzNjM5NjQy?story_media_id=3964558611431104520_7875808514&dmpr=MXZnbGFpMXdyYzNveg==";

type IconName =
  | "arrow"
  | "calendar"
  | "check"
  | "chevron"
  | "clock"
  | "flower"
  | "hair"
  | "heart"
  | "instagram"
  | "location"
  | "massage"
  | "pilates"
  | "posture"
  | "sparkle"
  | "whatsapp";

function Icon({ name, size = 22 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, React.ReactNode> = {
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m13 6 6 6-6 6" />
      </>
    ),
    calendar: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M16 3v4M8 3v4M3 10h18" />
      </>
    ),
    check: <path d="m5 12 4 4L19 6" />,
    chevron: <path d="m9 18 6-6-6-6" />,
    clock: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    flower: (
      <>
        <circle cx="12" cy="12" r="2" />
        <path d="M12 10c-3-1-4-3-3-5 3 0 4 2 3 5ZM14 12c1-3 3-4 5-3 0 3-2 4-5 3ZM12 14c3 1 4 3 3 5-3 0-4-2-3-5ZM10 12c-1 3-3 4-5 3 0-3 2-4 5-3Z" />
      </>
    ),
    hair: (
      <>
        <path d="M7 20c-1-5 0-10 5-16 5 6 6 11 5 16" />
        <path d="M9 19c1-3 2-6 3-10 1 4 2 7 3 10M6 8c-1 3-1 6 0 9M18 8c1 3 1 6 0 9" />
      </>
    ),
    heart: (
      <path d="M20.8 8.5c0 5-8.8 10.2-8.8 10.2S3.2 13.5 3.2 8.5A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 8.8 1.5Z" />
    ),
    instagram: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r=".7" fill="currentColor" stroke="none" />
      </>
    ),
    location: (
      <>
        <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="2.5" />
      </>
    ),
    massage: (
      <>
        <path d="M5 18c3-2 4-5 4-9M19 18c-3-2-4-5-4-9M9 9c0-3 1-5 3-6 2 1 3 3 3 6" />
        <path d="M8 21h8M6 15c4 2 8 2 12 0" />
      </>
    ),
    pilates: (
      <>
        <circle cx="12" cy="4.5" r="2" />
        <path d="m12 7-2 5 2 3 4 5M10 12l-5 3M12 10l5 2" />
      </>
    ),
    posture: (
      <>
        <path d="M12 3c-2 4-2 7 0 9s2 5 0 9" />
        <path d="M7 5h10M6 19h12M8 8c2 1 6 1 8 0M8 15c2-1 6-1 8 0" />
      </>
    ),
    sparkle: (
      <>
        <path d="M12 3c.6 5 2 6.4 7 7-5 .6-6.4 2-7 7-.6-5-2-6.4-7-7 5-.6 6.4-2 7-7Z" />
        <path d="M19 16c.2 2 1 2.8 3 3-2 .2-2.8 1-3 3-.2-2-1-2.8-3-3 2-.2 2.8-1 3-3Z" />
      </>
    ),
    whatsapp: (
      <>
        <path d="M20 11.6a8 8 0 0 1-11.8 7l-4.2 1 1.1-4A8 8 0 1 1 20 11.6Z" />
        <path d="M8.2 7.8c.4 4 3.1 6.7 7 7.1M8.2 7.8l1.6-.4 1.3 2-1 1.1M15.2 14.9l.5-1.6-2-1.2-1.1 1" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

function Logo({ light = false }: { light?: boolean }) {
  return (
    <a
      href="#inicio"
      className={`logo ${light ? "logo-light" : ""}`}
      aria-label="Studio Jullia's - início"
    >
      <img
        src="/images/logo-jullias.png"
        alt="Jullia's Studio | Beleza e Bem-estar"
        style={{
          height: "80px",
          width: "80px",
          borderRadius: "60%",
          objectFit: "cover",
        }}
      />
    </a>
  );
}


const services = [
  {
    icon: "hair" as IconName,
    title: "Cachos Renovados",
    text: "Corte, coloração, tratamentos capilares e revitalização especializada para cabelos cacheados.",
    instagramLink: "https://scontent.cdninstagram.com/v/t51.82787-15/758752918_18328934749256515_475808100329309701_n.webp?stp=c0.5x0.5f_dst-jpg_e35_p150x150_tt6_u&_nc_cat=106&ccb=7-5&_nc_sid=18de74&efg=eyJlZmdfdGFnIjoiU1RPUlkuYmVzdF9pbWFnZV91cmxnZW4uQzMifQ%3D%3D&_nc_ohc=rXtiyThNkYAQ7kNvwH9AZnl&_nc_oc=AdoXrt0bw4eXybNohy_l4tk6jUPGOO9tsMbD4IAlj0kpaEzgual8VTVuqrRDPMP2FxuGL2fNC1C8Pq5DDxprmZsf&_nc_zt=23&_nc_ht=scontent.cdninstagram.com&_nc_gid=Pg_x-XGG-TdEKQdhxgvGkg&_nc_ss=7b789&_nc_ct=FQQ1Ciw8FQoVAgAAAA&oh=00_AQVEGfWnDvnhxszxzWTfgPC4r1xVHBpluge2Zy8xoBlq_g&oe=6B20C975",  
  },
  {

    icon: "massage" as IconName,
    title: "Massagem & Drenagem",
    text: "Massagem relaxante, drenagem linfática e terapias corporais para aliviar as tensões.",
    instagramLink: "https://instagram.com",
  },
  {
    icon: "pilates" as IconName,
    title: "Pilates",
    text: "Aulas personalizadas com foco em postura, fortalecimento, flexibilidade e bem-estar físico.",
    instagramLink: "https://instagram.com",
  },
  {
    icon: "posture" as IconName,
    title: "Saúde Postural",
    text: "Teste de pisada e palmilha postural personalizada para mais conforto e prevenção de dores.",
    instagramLink: "https://instagram.com",
  },
  {
    icon: "sparkle" as IconName,
    title: "Beleza & Estética",
    text: "Cuidados completos para sua autoestima, com escuta atenta e atendimento individualizado.",
    instagramLink: "https://instagram.com",
  },
];


const results = [
  {
    image: "/images/cachos.png",
    eyebrow: "Cachos",
    title: "Definição que respeita sua identidade",
    text: "Corte e finalização personalizados para valorizar cada curvatura.",
  },
  {
    image: "/images/studio-wellness.png",
    eyebrow: "Nosso espaço",
    title: "Um refúgio para cuidar de você",
    text: "Ambientes pensados para desacelerar, respirar e se reconectar.",
  },
  {
    image: "/images/pilates.png",
    eyebrow: "Movimento",
    title: "Força, equilíbrio e presença",
    text: "Práticas personalizadas que acompanham o ritmo do seu corpo.",
  },
  {
    image: "/images/cachos.png",
    eyebrow: "Transformação",
    title: "Brilho, forma e movimento natural",
    text: "Tratamentos que devolvem vitalidade sem apagar quem você é.",
  },
  {
    image: "/images/studio-wellness.png",
    eyebrow: "Bem-estar",
    title: "Cuidado que se sente por inteiro",
    text: "Uma experiência acolhedora do primeiro contato ao último detalhe.",
  },
];

const testimonials = [
  {
    name: "Mariana Alves",
    service: "Cachos & finalização",
    text: "Finalmente encontrei alguém que entende meu cabelo. Saí me sentindo linda, leve e com os cachos muito mais definidos.",
  },
  {
    name: "Renata Souza",
    service: "Drenagem linfática",
    text: "O atendimento é extremamente cuidadoso. As sessões de drenagem fizeram diferença real no meu bem-estar e na minha rotina.",
  },
  {
    name: "Carla Menezes",
    service: "Pilates personalizado",
    text: "As aulas respeitam meus limites e, ao mesmo tempo, me desafiam. Minha postura e minhas dores melhoraram muito.",
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [resultIndex, setResultIndex] = useState(0);
  const [testimonialIndex, setTestimonialIndex] = useState(0);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const moveResult = (direction: number) =>
    setResultIndex((current) => (current + direction + results.length) % results.length);
  const moveTestimonial = (direction: number) =>
    setTestimonialIndex(
      (current) => (current + direction + testimonials.length) % testimonials.length,
    );

  return (
    <div className="site-shell">
      <header className="navbar">
        <div className="container nav-inner">
          <Logo />
          <nav
            className={menuOpen ? "nav-links is-open" : "nav-links"}
            aria-label="Navegação principal"
          >
            {[
              ["Início", "#inicio"],
              ["Serviços", "#servicos"],
              ["Transformações", "#transformacoes"],
              ["Bem-estar", "#bem-estar"],
              ["Contato", "#contato"],
            ].map(([label, href]) => (
              <a key={href} href={href} onClick={() => setMenuOpen(false)}>
                {label}
              </a>
            ))}
            <a
              className="button button-primary mobile-cta"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <Icon name="whatsapp" size={18} /> Agendar pelo WhatsApp
            </a>
          </nav>
          <a
            className="button button-primary desktop-cta"
            href={whatsappLink}
            target="_blank"
            rel="noreferrer"
          >
            <Icon name="whatsapp" size={18} /> Agendar pelo WhatsApp
          </a>
          <button
            className={menuOpen ? "menu-button is-open" : "menu-button"}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            aria-expanded={menuOpen}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-orb hero-orb-one" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <div className="eyebrow">
                <span /> Saúde · Beleza · Bem-estar
              </div>
              <h1>
                Cuidado completo para realçar sua <em>beleza</em> e equilibrar o seu corpo
              </h1>
              <p>
                Especialistas em cabelos, cachos, massagem, drenagem e Pilates com atendimento
                personalizado.
              </p>
              <div className="hero-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-primary button-large"
                >
                  Agendar horário <Icon name="arrow" size={19} />
                </a>
                <a href="#servicos" className="button button-outline button-large">
                  Explorar serviços
                </a>
              </div>
              <div className="hero-trust">
                <div className="trust-avatars">
                  <span>J</span>
                  <span>M</span>
                  <span>R</span>
                </div>
                <div>
                  <strong>
                    5.0 <span>★★★★★</span>
                  </strong>
                  <small>Experiências que acolhem e transformam</small>
                </div>
              </div>
            </div>
            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  src="/images/studio-wellness.png"
                  alt="Ambiente sereno e iluminado do Studio Jullia's"
                />
                <div className="image-line" />
              </div>
              <div className="floating-card">
                <div className="floating-icon">
                  <Icon name="flower" />
                </div>
                <div>
                  <small>Seu momento</small>
                  <strong>de pausa e cuidado</strong>
                </div>
              </div>
              <span className="vertical-note">STUDIO JULLIA&apos;S · JABAQUARA</span>
            </div>
          </div>
          <div className="scroll-note">
            <span /> DESCUBRA
          </div>
        </section>

        <section className="services section" id="servicos">
          <div className="container">
            <div className="section-heading split-heading">
              <div>
                <div className="eyebrow">
                  <span /> Experiências para você
                </div>
                <h2>
                  Nossos <em>Serviços</em>
                </h2>
              </div>
              <p>
                Um cuidado integrado, sensível e especializado para acompanhar você em cada fase.
              </p>
            </div>
            <div className="service-grid">
              {services.map((service, index) => (
                <article
                  className={`service-card ${index === 0 ? "featured" : ""}`}
                  key={service.title}
                >
                  <div className="service-number">0{index + 1}</div>
                  <a
                    href={service.instagramLink}
                    target="_blank"
                    rel="noreferrer"
                    className="service-icon"
                    title={`Ver destaque de ${service.title} no Instagram`}
                  >
                    <Icon name={service.icon} size={27} />
                  </a>
                  <h3>{service.title}</h3>
                  <p>{service.text}</p>
                  <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginTop: "auto" }}>
                    <a href={service.instagramLink} target="_blank" rel="noreferrer">
                      <Icon name="instagram" size={16} /> Ver destaque no Instagram
                    </a>
                    <a href={whatsappLink} target="_blank" rel="noreferrer">
                      Agendar este serviço <Icon name="arrow" size={17} />
                    </a>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </section>

        <section className="results section" id="transformacoes">
          <div className="container results-grid">
            <div className="results-copy">
              <div className="eyebrow eyebrow-light">
                <span /> Resultados reais
              </div>
              <h2>
                Transformações que vão <em>além do espelho</em>
              </h2>
              <p>
                Mais que uma mudança visual, cada cuidado é um convite para reconhecer sua beleza e
                se sentir bem no próprio corpo.
              </p>
              <div className="carousel-controls">
                <button onClick={() => moveResult(-1)} aria-label="Resultado anterior">
                  <Icon name="chevron" size={20} />
                </button>
                <span>
                  <strong>0{resultIndex + 1}</strong> / 0{results.length}
                </span>
                <button onClick={() => moveResult(1)} aria-label="Próximo resultado">
                  <Icon name="chevron" size={20} />
                </button>
              </div>
            </div>
            <div className="result-stage">
              <img src={results[resultIndex].image} alt={results[resultIndex].title} />
              <div className="result-caption" key={resultIndex}>
                <small>{results[resultIndex].eyebrow}</small>
                <h3>{results[resultIndex].title}</h3>
                <p>{results[resultIndex].text}</p>
              </div>
              <div className="result-dots">
                {results.map((_, index) => (
                  <button
                    key={index}
                    className={index === resultIndex ? "active" : ""}
                    onClick={() => setResultIndex(index)}
                    aria-label={`Ver resultado ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="why section" id="bem-estar">
          <div className="container">
            <div className="section-heading centered">
              <div className="eyebrow">
                <span /> Nosso jeito de cuidar <span />
              </div>
              <h2>
                Por que escolher o <em>Studio Jullia&apos;s?</em>
              </h2>
            </div>
            <div className="why-grid">
              {[
                [
                  "hair",
                  "Especialistas em Cachos e Cabelos",
                  "Técnica, escuta e um olhar atento à beleza natural de cada fio.",
                ],
                [
                  "posture",
                  "Saúde Integrada",
                  "Pilates, postura e bem-estar conectados em um cuidado completo.",
                ],
                [
                  "heart",
                  "Atendimento Acolhedor",
                  "Hora marcada, atenção individual e uma experiência sem pressa.",
                ],
              ].map(([icon, title, text]) => (
                <article className="why-card" key={title}>
                  <div className="why-icon">
                    <Icon name={icon as IconName} size={28} />
                  </div>
                  <div>
                    <h3>{title}</h3>
                    <p>{text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="testimonials section">
          <div className="container">
            <div className="testimonial-layout">
              <div className="testimonial-intro">
                <div className="eyebrow">
                  <span /> Histórias de cuidado
                </div>
                <h2>
                  Quem vive, <em>sente.</em>
                  <br />
                  Quem sente, conta.
                </h2>
                <p>Relatos de quem escolheu reservar um tempo para si.</p>
                <div className="carousel-controls dark">
                  <button onClick={() => moveTestimonial(-1)} aria-label="Depoimento anterior">
                    <Icon name="chevron" size={20} />
                  </button>
                  <button onClick={() => moveTestimonial(1)} aria-label="Próximo depoimento">
                    <Icon name="chevron" size={20} />
                  </button>
                </div>
              </div>
              <article className="testimonial-card" key={testimonialIndex}>
                <div className="quote-mark">“</div>
                <div className="stars">★★★★★</div>
                <blockquote>{testimonials[testimonialIndex].text}</blockquote>
                <footer>
                  <span className="client-initial">
                    {testimonials[testimonialIndex].name.charAt(0)}
                  </span>
                  <div>
                    <strong>{testimonials[testimonialIndex].name}</strong>
                    <small>{testimonials[testimonialIndex].service}</small>
                  </div>
                </footer>
              </article>
              <div className="testimonial-peek" aria-hidden="true">
                <div className="stars">★★★★★</div>
                <p>{testimonials[(testimonialIndex + 1) % testimonials.length].text}</p>
              </div>
            </div>
          </div>
        </section>

        <section className="instagram-section section">
          <div className="container instagram-layout">
            <div className="instagram-copy">
              <div className="eyebrow">
                <span /> Acompanhe de perto
              </div>
              <h2>
                Inspire-se no nosso <em>Instagram</em>
              </h2>
              <p>
                Resultados, bastidores e pequenas pausas de autocuidado para levar o bem-estar
                também para a sua rotina.
              </p>
              <div className="instagram-bio">
                <Icon name="instagram" size={20} />
                <span>
                  <strong>@studiojullias</strong> · Especialista em Cabelos & Cachos | Massagem,
                  Drenagem & Pilates | Jabaquara — SP
                </span>
              </div>
              <a
                className="instagram-highlight-link"
                href={instagramHighlightLink}
                target="_blank"
                rel="noreferrer"
              >
                Ver destaque no Instagram <Icon name="arrow" size={17} />
              </a>
            </div>
            <div className="highlights">
              {[
                [
                  "sparkle",
                  "Destaques",
                  "https://www.instagram.com/stories/highlights/17866984683639642/",
                ],
                [
                  "hair",
                  "Cachos renovados",
                  "https://www.instagram.com/stories/highlights/17903373003529879/",
                ],
                [
                  "heart",
                  "Clientes",
                  "https://www.instagram.com/stories/highlights/17985316585311846/",
                ],
                [
                  "flower",
                  "Cabelos",
                  "https://www.instagram.com/stories/highlights/17910635848201249/",
                ],
                [
                  "sparkle",
                  "Cílios",
                  "https://www.instagram.com/stories/highlights/17926473818474249/",
                ],
              ].map(([icon, label, link]) => (
                <a
                  href={link}
                  target="_blank"
                  rel="noreferrer"
                  className="highlight"
                  key={label}
                >
                  <span>
                    <Icon name={icon as IconName} size={26} />
                  </span>
                  <small>{label}</small>
                </a>
              ))}
            </div>

          </div>
        </section>

        <section className="contact section" id="contato">
          <div className="container contact-grid">
            <div className="contact-copy">
              <div className="eyebrow eyebrow-light">
                <span /> Seu momento começa aqui
              </div>
              <h2>
                Agende seu <em>momento</em>
              </h2>
              <p>Escolha o cuidado que você precisa. Nós preparamos o resto com todo carinho.</p>
              <div className="contact-details">
                <a
                  href="https://maps.google.com/?q=Jabaquara,+São+Paulo,+SP"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>
                    <Icon name="location" />
                  </span>
                  <div>
                    <small>Estamos em</small>
                    <strong>Jabaquara, São Paulo — SP</strong>
                    <u>Ver rota no Google Maps</u>
                  </div>
                </a>
                <div>
                  <span>
                    <Icon name="clock" />
                  </span>
                  <div>
                    <small>Atendimento</small>
                    <strong>Segunda a sábado</strong>
                    <p>Com hora marcada</p>
                  </div>
                </div>
              </div>
              <div className="contact-actions">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="button button-gold button-large"
                >
                  <Icon name="whatsapp" size={19} /> Falar no WhatsApp
                </a>
                <a
                  href="https://instagram.com/studiojullias"
                  target="_blank"
                  rel="noreferrer"
                  className="social-link"
                >
                  <Icon name="instagram" size={20} /> @studiojullias
                </a>
              </div>
            </div>
            <div className="map-card">
              <div className="map-roads">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
              <div className="map-label label-one">Jabaquara</div>
              <div className="map-label label-two">São Paulo</div>
              <div className="map-pin">
                <span>
                  <Icon name="location" size={23} />
                </span>
                <strong>Studio Jullia&apos;s</strong>
                <small>Beleza & Bem-estar</small>
              </div>
              <a
                href="https://maps.google.com/?q=Jabaquara,+São+Paulo,+SP"
                target="_blank"
                rel="noreferrer"
              >
                Abrir no mapa <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-main">
          <div className="footer-brand">
            <Logo light />
            <p>
              Beleza que floresce de dentro para fora. Cuidado completo, acolhedor e feito para
              você.
            </p>
          </div>
          <div className="footer-column">
            <strong>Navegue</strong>
            <a href="#inicio">Início</a>
            <a href="#servicos">Serviços</a>
            <a href="#transformacoes">Transformações</a>
          </div>
          <div className="footer-column">
            <strong>Conecte-se</strong>
            <a href={whatsappLink} target="_blank" rel="noreferrer">
              WhatsApp
            </a>
            <a href="https://instagram.com/studiojullias" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="#contato">Localização</a>
          </div>
          <div className="footer-note">
            <Icon name="flower" size={35} />
            <span>
              Seu cuidado.
              <br />
              <em>Seu momento.</em>
            </span>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© 2025 Studio Jullia&apos;s. Todos os direitos reservados.</span>
          <span>Jabaquara · São Paulo</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={whatsappLink}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar pelo WhatsApp"
      >
        <Icon name="whatsapp" size={26} />
        <span>Agendar</span>
      </a>
    </div>
  );
}

export default App;
