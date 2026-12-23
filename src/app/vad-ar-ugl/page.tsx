import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Formular } from "@/components/Formular";
import { breadcrumbLd } from "@/lib/schema";
import { absUrl, SITE } from "@/lib/site";
import { kommande, formatKr } from "@/data/kurser";
import { PaSidan } from "@/components/PaSidan";
import sjon from "@/bilder/landvettersjon.jpg";
import skogen from "@/bilder/tallskog.jpg";
import "./pelare.css";

const geist = localFont({ src: "../../fonts/geist.woff2", weight: "100 900", display: "swap", variable: "--font-geist" });

/*
 * Gräns för texten: sidan berättar bara det deltagaren får veta före kursen
 * (syfte, områden, ramar, vem som står bakom). Den beskriver aldrig övningar,
 * upplägg eller hur gruppen och individen utvecklas under veckan.
 */

const UPPDATERAD = "2026-12-23";
const TITEL = "Vad är UGL? Utbildningen förklarad";
const BESKRIVNING = "UGL, Utveckling av grupp och ledare, är en utbildning från Försvarshögskolan om hur människor påverkar varandra i grupp. Syfte, vem den passar, pris och svar på det du undrar.";

export const metadata: Metadata = {
  title: TITEL,
  description: BESKRIVNING,
  alternates: { canonical: "/vad-ar-ugl" },
  openGraph: { title: "Vad är UGL?", description: BESKRIVNING, url: absUrl("/vad-ar-ugl"), type: "article" },
};

const INNEHALL: [string, string][] = [
  ["vad-ugl-ar", "Vad UGL är och syftar till"],
  ["nar-det-fungerar", "När en grupp fungerar"],
  ["varfor", "Varför UGL"],
  ["for-vem", "Vem UGL är till för"],
  ["omraden", "Vad kursen handlar om"],
  ["nytta", "Nytta efteråt"],
  ["undrar", "Det du undrar"],
  ["bakom", "Vem som står bakom"],
  ["infor-beslutet", "Innan du bokar"],
  ["fragor", "Vanliga frågor"],
];

const FUNGERAR = [
  "Alla kommer till tals, även den som vill tänka först.",
  "Ni kan vara oense och ändå arbeta bra ihop.",
  "Det går att säga att man inte förstår.",
  "Ansvaret delas, och var och en vet sitt.",
];

const UNDRAR: { fraga: string; svar: string[]; slut: string }[] = [
  {
    fraga: "Måste jag dela med mig av privata saker?",
    svar: [
      "Många vill veta var gränsen går innan de bokar, och det är en bra fråga att ställa.",
      "UGL är en utbildning, inte terapi. Du bestämmer själv vad du berättar, och handledarna får inte pressa någon. Det som sägs i gruppen stannar i gruppen. Du får berätta om din egen upplevelse, men inte om någon annans.",
    ],
    slut: "Du kan vara öppen på ditt sätt. Det räcker.",
  },
  {
    fraga: "Varför tar det en hel vecka?",
    svar: [
      "En vecka är mycket tid, både för dig och för dem som täcker upp på jobbet.",
      "Att förändra hur du möter andra går sällan på en förmiddag mellan två möten. Därför hålls veckan ihop, så att du kan lägga det andra åt sidan.",
    ],
    slut: "Välj en vecka som fungerar för dig. Det är bättre att vänta än att vara halvt närvarande.",
  },
  {
    fraga: "Varför känner ingen varandra?",
    svar: [
      "Det kan kännas ovant att kliva in i ett rum med bara nya ansikten. Alla andra gör samma sak.",
      "Ingen är din chef, din kollega eller din kund. Du behöver inte leva upp till någon roll, och ingen i gruppen sitter bredvid dig på måndag.",
    ],
    slut: "Du får vara den du är, utan historik.",
  },
  {
    fraga: "Varför berättar ni inte allt i förväg?",
    svar: [
      "Ingen vill tacka ja till något som verkar hemligt. Därför säger vi det rakt ut: syftet, områdena och ramarna är öppna och står på den här sidan. Vad ni gör under veckan berättar vi inte.",
      "Skälet är att kursen ger mest när du möter den utan facit. Det är som med en bra film. Den blir sämre om någon har berättat slutet.",
    ],
    slut: "Du ska känna dig trygg med ditt beslut. Är det något som gör att du tvekar, fråga oss.",
  },
];

export default function VadArUgl() {
  const priser = kommande().map((k) => k.totalpris);
  const lagst = formatKr(Math.min(...priser));
  const hogst = formatKr(Math.max(...priser));

  const FRAGOR: [string, string][] = [
    ["Vad står UGL för?", "UGL står för Utveckling av grupp och ledare. På engelska heter kursen Understanding Group and Leader."],
    ["Hur går UGL till?", "Kursen hålls på en kursgård under fem dagar i följd, med 8 till 12 deltagare och två handledare. Vad ni gör under veckan berättar vi inte i förväg, eftersom kursen ger mest när du möter den utan facit."],
    ["Vad kostar en UGL-kurs?", `De kommande kursveckorna hos oss kostar mellan ${lagst} och ${hogst} exklusive moms. Kursavgift, boende och måltider ingår. Priset skiljer sig mellan kursgårdarna. Resan betalar du själv.`],
    ["Vem brukar betala?", "Oftast arbetsgivaren, eller det egna företaget. Behöver du ett underlag till den som ska godkänna kursen hjälper vi dig med det."],
    ["Är UGL en ledarskapsutbildning?", "Ja, men den är till för alla roller. Du blir bättre på att leda, på att vara medarbetare och på att vara en del av en grupp."],
    ["Vad är skillnaden mellan UGL och UL?", "Båda kommer från Försvarshögskolan. UGL handlar om dig i samspel med en grupp. UL, Utvecklande ledarskap, handlar om hur du leder andra utifrån ledarskapsmodellen."],
    ["Kan jag gå med en kollega?", "Ja, men inte samma vecka. Deltagarna ska inte känna varandra sedan tidigare."],
    ["Får jag ett intyg?", "Ja, du får ett kursintyg när du har genomfört hela kursen."],
  ];

  return (
    <div className={`pg ${geist.variable}`}>
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Vad är UGL?", path: "/vad-ar-ugl" }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: "Vad är UGL?", description: BESKRIVNING, inLanguage: "sv",
        datePublished: "2026-10-30", dateModified: UPPDATERAD, mainEntityOfPage: absUrl("/vad-ar-ugl"),
        author: { "@type": "Person", name: SITE.person, jobTitle: SITE.personTitle, sameAs: [SITE.personLinkedin] },
        publisher: { "@id": SITE.url + "/#organization" },
        about: { "@type": "Course", name: "UGL, Utveckling av grupp och ledare", description: BESKRIVNING, provider: { "@type": "CollegeOrUniversity", name: "Försvarshögskolan", url: "https://www.fhs.se" } },
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FRAGOR.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <header className="pg-hero">
        <Image src={sjon} alt="" fill sizes="100vw" preload className="pg-hero__bild" />
        <div className="pg-in">
          <nav className="pg-vag" aria-label="Du är här"><Link href="/">Start</Link><i aria-hidden="true">/</i><span aria-current="page">Vad är UGL?</span></nav>
          <p className="pg-etikett">Guide: Utveckling av grupp och ledare</p>
          <h1>Vad är UGL?</h1>
          <div className="pg-hero__rad">
            <div>
              <p className="pg-hero__sam">Sammanfattning</p>
              <p className="pg-hero__text">UGL står för Utveckling av grupp och ledare. Det är en utbildning från Försvarshögskolan om hur människor påverkar varandra i grupp. Syftet är att du ska bli effektivare som gruppmedlem, medarbetare och ledare.</p>
              <div className="pg-knappar">
                <Link href="/kurser" className="pg-kn pg-kn--ljus">Se kursveckorna</Link>
                <a href="#prata" className="pg-kn pg-kn--linje">Prata med en handledare</a>
              </div>
              <p className="pg-skribent">Av <a href="#skribent">{SITE.person}</a>, UGL-handledare. Uppdaterad {UPPDATERAD}. 7 minuters läsning.</p>
            </div>
            <dl className="pg-fakta">
              <div><dt>Längd</dt><dd>Fem dagar i följd, måndag till fredag</dd></div>
              <div><dt>Plats</dt><dd>Kursgård, med boende och måltider</dd></div>
              <div><dt>Grupp</dt><dd>8 till 12 deltagare som inte känner varandra</dd></div>
              <div><dt>Ledning</dt><dd>Två handledare, certifierade av Försvarshögskolan</dd></div>
              <div><dt>Krav</dt><dd>Inga förkunskaper</dd></div>
              <div><dt>Pris</dt><dd>{lagst} till {hogst} exklusive moms</dd></div>
            </dl>
          </div>
        </div>
      </header>

      <div className="pg-las">
        <PaSidan delar={INNEHALL} />

        <article className="pg-art">
          <section id="vad-ugl-ar">
            <h2>Vad UGL är och syftar till</h2>
            <h3>Vad det är</h3>
            <p>Under fem dagar får du möjlighet att se hur du själv, gruppen och ledarskapet hänger ihop. Ni är 8 till 12 deltagare som inte känner varandra, och två certifierade handledare leder kursen.</p>
            <h3>Vad det syftar till</h3>
            <p>Du ska förstå dig själv och andra bättre, och kunna använda det i de grupper du är med i. Det gäller vare sig du är chef eller inte.</p>
            <h3>Vad namnet betyder</h3>
            <dl className="pg-namn">
              <div><dt>Utveckling</dt><dd>Du ser dina egna beteenden tydligare och kan välja hur du agerar.</dd></div>
              <div><dt>Grupp</dt><dd>Du förstår hur människor påverkar varandra och vad som hjälper ett samarbete.</dd></div>
              <div><dt>Ledare</dt><dd>Du leder genom det du gör, med eller utan chefstitel.</dd></div>
            </dl>
          </section>

          <section id="nar-det-fungerar">
            <h2>När en grupp fungerar</h2>
            <p>Många har någon gång varit med i en grupp där samarbetet var lätt. Det märks i det lilla.</p>
            <ul className="pg-fung">{FUNGERAR.map((t) => <li key={t}>{t}</li>)}</ul>
            <p>Sådana grupper formas av hur människorna i dem möter varandra. Det går att förstå och att öva på, och det är vad UGL handlar om.</p>
            <aside className="pg-ex">
              <b>Exempel</b>
              <p>Sara leder ett projekt med sju personer. På ett möte väntar hon med sin egen åsikt och frågar de andra först. Två som brukar vara tysta berättar vad de har sett. Det är samma grupp och samma fråga, men ett annat samtal. Det började med att en person gjorde något annorlunda.</p>
            </aside>
          </section>

          <section id="varfor">
            <h2>Varför UGL gör dig effektivare i en grupp</h2>
            <p>UGL utgår från en enkel tanke. Du påverkar alltid gruppen du är i, och gruppen påverkar dig. Ju bättre du ser det, desto lättare blir det att välja hur du vill agera.</p>
            <p>Bakom kursen finns Försvarshögskolans ledarskapsmodell, som bygger på forskning. Den säger i korthet att ledarskap är beteenden. Hur du agerar beror både på dig själv och på gruppen och läget du befinner dig i.</p>
            <figure className="pg-fig">
              <div className="pg-modell">
                <div><b>Du</b><span>Hur du är och vad du kan</span></div>
                <div><b>Dina beteenden</b><span>Det du kan välja och träna på</span></div>
                <div><b>Gruppen</b><span>Människorna och läget</span></div>
              </div>
              <figcaption>Förenklad figur av UGL Sverige, efter Larsson, Lundin och Zander (2023).</figcaption>
            </figure>
            <h3>Därför är UGL användbart i alla roller</h3>
            <p><strong>Som gruppmedlem</strong> bidrar du mer medvetet. Du säger vad du menar och lyssnar på vad andra menar.</p>
            <p><strong>Som medarbetare</strong> tar du ansvar för mer än din egen uppgift. Du stöttar kollegor och chef, och tar upp det som skaver.</p>
            <p><strong>Som ledare</strong> är du ett föredöme, visar omtanke och får andra att vilja bidra. Det gäller också dig som leder utan att vara chef.</p>
            <p className="pg-vidare"><b>Läs vidare</b> Utvecklande ledarskap (UL) är Försvarshögskolans kurs för dig som vill arbeta vidare med ditt eget sätt att leda. <Link href="/kontakt#ul">Jag är intresserad av UL</Link></p>
          </section>

          <section id="for-vem">
            <h2>Vem är UGL till för?</h2>
            <p>För dig som arbetar med andra. Du behöver inga förkunskaper och du behöver inte vara chef. I samma grupp kan det finnas en specialist, en nybliven chef och någon som har lett i tjugo år.</p>
            <dl className="pg-rader">
              <div><dt>Medarbetare och specialist</dt><dd>Du vill samarbeta bättre, våga säga ifrån och förstå varför vissa möten skaver.</dd></div>
              <div><dt>Ny chef eller projektledare</dt><dd>Du har fått ansvar för en grupp och vill stå tryggt i rollen.</dd></div>
              <div><dt>Erfaren chef</dt><dd>Du har lett länge och vill se på ditt ledarskap med nya ögon.</dd></div>
            </dl>
            <div className="pg-vanta">
              <h3>När är det bättre att vänta?</h3>
              <p>Kursen är känslomässigt krävande, så du behöver vara i balans när du går. Mår du dåligt just nu eller är mitt i en kris är det klokt att vänta och ta hand om det först. Kursen finns kvar.</p>
              <p>Vänta också om du inte kan vara med hela veckan. Det går inte att komma och gå.</p>
              <p>Är du osäker? <a href={`tel:${SITE.phoneIntl}`}>Ring oss på {SITE.phone}</a> så pratar vi igenom det.</p>
            </div>
          </section>

          <section id="omraden">
            <h2>Vad handlar kursen om?</h2>
            <p>Kursen rör sig inom områden som hänger ihop, precis som de gör på jobbet.</p>
            <dl className="pg-plattor">
              <div><dt>Självkännedom</dt><dd>Vad som styr hur du agerar, och vad det betyder för andra.</dd></div>
              <div><dt>Kommunikation</dt><dd>Att säga det du menar, och att ge och ta emot feedback som går att använda.</dd></div>
              <div><dt>Gruppen</dt><dd>Hur roller, normer, konflikter och beslut påverkar ett samarbete.</dd></div>
              <div><dt>Ledarskap</dt><dd>Hur olika sätt att leda påverkar människor och resultat.</dd></div>
            </dl>
          </section>

          <section id="nytta">
            <h2>Vad har du nytta av efteråt?</h2>
            <p>Skillnaden ska märkas i din vardag. Det här vill kursen ge dig:</p>
            <ul className="pg-bockar">
              <li>Du tar upp saker medan de fortfarande är små.</li>
              <li>Du ger feedback som den andra kan använda, och kan ta emot den själv.</li>
              <li>Du märker när en grupp har kört fast och vet mer om vad som kan hjälpa.</li>
              <li>Du känner igen dina egna reaktioner och kan välja hur du agerar.</li>
            </ul>
            <p>En kurs gör inte jobbet åt dig. Det du lär dig behöver användas hemma i din egen grupp, gärna med stöd av din chef och dina kollegor.</p>
            <h3>Vad forskningen säger</h3>
            <p>Forskare har följt 61 chefer som gått UGL och frågat 318 av deras medarbetare. Resultaten talar för att det finns goda chanser till ett bättre ledarskap i medarbetarnas ögon. Studien var liten och saknade jämförelsegrupp, så den är ett gott tecken och inget löfte.</p>
            <p className="pg-vidare"><b>Läs vidare</b> <Link href="/forskning">Vad forskningen säger om UGL</Link></p>
          </section>

          <section id="undrar">
            <h2>Det är klart att du undrar</h2>
            <p>Att tveka inför UGL är rimligt. Du ska säga ja till något nytt, tillsammans med människor du inte har träffat. Här är raka svar.</p>
            <div className="pg-skog"><Image src={skogen} alt="Stig genom tallskog" fill sizes="(min-width: 1000px) 760px, 100vw" /></div>
            {UNDRAR.map((u) => (
              <div key={u.fraga} className="pg-und">
                <h3>{u.fraga}</h3>
                {u.svar.map((t) => <p key={t}>{t}</p>)}
                <p><strong>{u.slut}</strong></p>
              </div>
            ))}
          </section>

          <section id="bakom">
            <h2>Vem står bakom UGL?</h2>
            <p>Försvarshögskolan äger UGL, utvecklar kursen och utbildar alla handledare. Kursen vilar på forskning om ledarskap och om hur grupper fungerar.</p>
            <ol className="pg-ar">
              <li><b>1981</b><span>UGL börjar användas inom Försvarsmakten.</span></li>
              <li><b>2000</b><span>Försvarshögskolan tar över ansvaret för kursen.</span></li>
              <li><b>2022</b><span>Den senaste större omarbetningen görs.</span></li>
            </ol>
            <p>UGL Sverige är inte en del av Försvarshögskolan. Vi samlar öppna kursveckor från flera arrangörer och hjälper dig att hitta en som passar. <Link href="/om-oss">Så arbetar vi</Link></p>
          </section>

          <section id="infor-beslutet">
            <div className="pg-blad">
              <h2>Fråga dig själv innan du bokar</h2>
              {["Vad vill jag bli bättre på när jag arbetar med andra?", "I vilken grupp skulle det göra störst skillnad?", "Kan jag vara med hela veckan, utan att jobba vid sidan av?", "Är jag i balans just nu?", "Vem kan stötta mig när jag kommer hem?"].map((t) => (
                <label key={t}><input type="checkbox" /><span>{t}</span></label>
              ))}
              <p>Ta gärna med svaren till den som ska godkänna kursen. De visar varför du vill gå.</p>
            </div>
          </section>

          <section id="fragor" className="pg-fragor">
            <h2>Vanliga frågor</h2>
            <div>{FRAGOR.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}</div>
          </section>

          <section id="korthet">
            <h2>Det viktigaste i korthet</h2>
            <ul className="pg-punkter">
              <li>UGL är en utbildning från Försvarshögskolan om dig i samspel med andra.</li>
              <li>Den passar alla roller och kräver inga förkunskaper.</li>
              <li>Du bestämmer själv vad du delar.</li>
            </ul>
            <p className="pg-tamed"><b>En fråga att ta med dig</b>Hur påverkar du de grupper du är med i, även när du inte säger något?</p>
          </section>

          <section className="pg-kallor" aria-label="Källor, skribent och mer läsning">
            <h2>Källor</h2>
            <ul>
              <li>Försvarshögskolan, information om UGL. <a href="https://www.fhs.se" rel="noopener">fhs.se</a></li>
              <li>Larsson, G., Lundin, J. och Zander, A. (2023). Ledarskapsmodellen 2.0. Studentlitteratur.</li>
              <li>Sandahl, C., Larsson, G., Lundin, J. och Söderhjelm, T. M. (2019). <a href="https://doi.org/10.1108/LODJ-09-2018-0324" rel="noopener">The experiential understanding group-and-leader managerial course: long-term follow-up</a>. Leadership &amp; Organization Development Journal, 40(2), 151–162.</li>
            </ul>
            <h2 id="skribent">Om skribenten</h2>
            <p>{SITE.person} är UGL-handledare, certifierad av Försvarshögskolan, och driver UGL Sverige. <a href={SITE.personLinkedin} rel="noopener">LinkedIn</a></p>
            <h2>Läs vidare</h2>
            <ul>
              <li><Link href="/blogg/maste-man-vara-chef-for-att-ga-ugl">Måste man vara chef för att gå UGL?</Link></li>
              <li><Link href="/forskning">Vad forskningen säger om UGL</Link></li>
              <li><Link href="/kurser">Alla öppna kursveckor</Link></li>
            </ul>
          </section>
        </article>
      </div>

      <section className="pg-prata" id="prata">
        <div className="pg-in">
          <div>
            <h2 className="pg-h2">Möt en handledare innan du bestämmer dig</h2>
            <p className="pg-ingress">Ett öppet webinar online på 30 minuter, utan kostnad. Du får veta mer om UGL och kan ställa dina frågor, även anonymt i chatten.</p>
            <p>Anmäl dig så får du datum för nästa tillfälle.</p>
          </div>
          <div className="pg-form"><Formular typ="webinar" knapp="Anmäl mig" not="Vi mejlar dig datum och länk. Adressen används bara till det." tack="Tack. Vi mejlar dig datum och länk till nästa webinar." /></div>
        </div>
      </section>

      <section className="pg-slut" aria-labelledby="nasta">
        <Image src={sjon} alt="" fill sizes="100vw" />
        <div className="pg-in">
          <h2 id="nasta">Ta nästa steg</h2>
          <ul>
            <li><b>Boka</b><span>Se veckorna och reservera en plats.</span><Link href="/kurser" className="pg-kn pg-kn--ljus">Se kursveckorna</Link></li>
            <li><b>Skriv</b><span>Ställ din fråga, så svarar vi.</span><a href={`mailto:${SITE.email}`} className="pg-kn pg-kn--linje">Mejla oss</a></li>
            <li><b>Ring</b><span>Prata med oss om vad som passar dig.</span><a href={`tel:${SITE.phoneIntl}`} className="pg-kn pg-kn--linje">{SITE.phone}</a></li>
          </ul>
          <p className="pg-foto">Foto: <a href="https://commons.wikimedia.org/wiki/File:Landvettersj%C3%B6n_in_the_afternoon.jpg" rel="noopener">Landvettersjön</a>, Mart de Groot, <a href="https://creativecommons.org/licenses/by/4.0/deed.sv" rel="noopener">CC BY 4.0</a>. <a href="https://commons.wikimedia.org/wiki/File:Skeviks_naturreservat_1.jpg" rel="noopener">Skeviks naturreservat</a>, Niklas Henriksson, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sv" rel="noopener">CC BY-SA 4.0</a>. Bilderna är beskurna och mörkare än originalen.</p>
        </div>
      </section>
    </div>
  );
}
