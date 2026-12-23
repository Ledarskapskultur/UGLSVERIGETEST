/** Egen, förenklad figur av ledarskapsmodellens grundtanke. Inte en kopia av originalet. */
export function ModellFigur() {
  const beskr = "Två cirklar som överlappar varandra: du, och gruppen med sitt sammanhang. Där de möts finns dina beteenden. De påverkar både din egen utveckling och gruppens resultat.";
  return (
    <figure className="mfig">
      <svg className="mfig__bred" viewBox="0 0 760 330" role="img" aria-label={beskr}>
        <defs><clipPath id="mf1"><circle cx="165" cy="165" r="150" /></clipPath></defs>
        <circle cx="165" cy="165" r="150" fill="#EFE7D6" />
        <circle cx="345" cy="165" r="150" fill="#E4DCCB" />
        <circle cx="345" cy="165" r="150" fill="#F9A900" clipPath="url(#mf1)" />
        <g textAnchor="middle" fill="#17191B">
          <text x="95" y="150" className="mfig__t">Du</text>
          <text x="95" y="176" className="mfig__l">Hur du är</text>
          <text x="95" y="197" className="mfig__l">och vad du kan</text>
          <text x="415" y="150" className="mfig__t">Gruppen</text>
          <text x="415" y="176" className="mfig__l">Människorna</text>
          <text x="415" y="197" className="mfig__l">och läget</text>
          <text x="255" y="160" className="mfig__t mfig__t--mitt">Dina</text>
          <text x="255" y="184" className="mfig__t mfig__t--mitt">beteenden</text>
        </g>
        <g fill="none" stroke="#17191B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M508 140 C 530 124, 540 108, 562 100" /><path d="M551 96 L563 99.500 L557 110" />
          <path d="M508 190 C 530 206, 540 222, 562 230" /><path d="M557 220 L563 230.500 L551 234" />
        </g>
        <g fill="#17191B">
          <text x="580" y="96" className="mfig__t">Du utvecklas</text>
          <text x="580" y="120" className="mfig__l">Större självkännedom</text>
          <text x="580" y="226" className="mfig__t">Gruppen lyckas</text>
          <text x="580" y="250" className="mfig__l">Bättre samarbete</text>
        </g>
      </svg>
      <svg className="mfig__smal" viewBox="0 0 340 500" role="img" aria-label={beskr}>
        <defs><clipPath id="mf2"><circle cx="115" cy="120" r="110" /></clipPath></defs>
        <circle cx="115" cy="120" r="110" fill="#EFE7D6" />
        <circle cx="225" cy="120" r="110" fill="#E4DCCB" />
        <circle cx="225" cy="120" r="110" fill="#F9A900" clipPath="url(#mf2)" />
        <g textAnchor="middle" fill="#17191B">
          <text x="58" y="125" className="mfig__t">Du</text>
          <text x="281" y="125" className="mfig__t mfig__t--mitt">Gruppen</text>
          <text x="170" y="116" className="mfig__t mfig__t--mitt">Dina</text>
          <text x="170" y="138" className="mfig__t mfig__t--mitt">beteenden</text>
        </g>
        <g fill="none" stroke="#17191B" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M170 248 L170 296" /><path d="M162 287 L170 297 L178 287" />
        </g>
        <g fill="#17191B" textAnchor="middle">
          <text x="170" y="340" className="mfig__t">Du utvecklas</text>
          <text x="170" y="364" className="mfig__l">Större självkännedom</text>
          <text x="170" y="420" className="mfig__t">Gruppen lyckas</text>
          <text x="170" y="444" className="mfig__l">Bättre samarbete</text>
        </g>
      </svg>
      <figcaption>UGL lägger tyngden på det gula fältet: mötet mellan dig och gruppen. Förenklad figur av UGL Sverige, efter Larsson, Lundin och Zander (2023).</figcaption>
    </figure>
  );
}
