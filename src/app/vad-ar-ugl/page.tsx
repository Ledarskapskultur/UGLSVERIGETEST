import type { Metadata } from "next";
import Image from "next/image";
import localFont from "next/font/local";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Formular } from "@/components/Formular";
import { breadcrumbLd } from "@/lib/schema";
import { absUrl, SITE } from "@/lib/site";
import { kommande, formatKr } from "@/data/kurser";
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
          <h1>Vad är UGL?</h1>
          <div className="pg-hero__rad">
            <div>
              <p className="pg-etikett">Utveckling av grupp och ledare</p>
              <p className="pg-hero__text">UGL står för Utveckling av grupp och ledare. Det är en utbildning från Försvarshögskolan om hur människor påverkar varandra i grupp. Syftet är att du ska bli effektivare som gruppmedlem, medarbetare och ledare.</p>
              <p className="pg-skribent">Av <a href="#skribent">{SITE.person}</a>, UGL-handledare. Uppdaterad {UPPDATERAD}. 10 minuters läsning.</p>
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

      <section className="pg-ord" id="sammanfattning">
        <div className="pg-in">
          <h2 className="pg-h2">Vad UGL är och syftar till</h2>
          <div className="pg-ord__text">
            <div><h3>Vad det är</h3><p>Under fem dagar får du möjlighet att se hur du själv, gruppen och ledarskapet hänger ihop. Ni är 8 till 12 deltagare som inte känner varandra, och två certifierade handledare leder kursen.</p></div>
            <div><h3>Vad det syftar till</h3><p>Du ska förstå dig själv och andra bättre, och kunna använda det i de grupper du är med i. Det gäller vare sig du är chef eller inte.</p></div>
          </div>
          <div className="pg-tre">
            <div><h3>Utveckling</h3><p>Du ser dina egna beteenden tydligare och kan välja hur du agerar.</p></div>
            <div><h3>Grupp</h3><p>Du förstår hur människor påverkar varandra och vad som hjälper ett samarbete.</p></div>
            <div><h3>Ledare</h3><p>Du leder genom det du gör, med eller utan chefstitel.</p></div>
          </div>
        </div>
      </section>

      <section className="pg-igen" id="nar-det-fungerar">
        <div className="pg-in">
          <h2 className="pg-h2">När en grupp fungerar</h2>
          <p className="pg-ingress">Många har någon gång varit med i en grupp där samarbetet var lätt. Det märks i det lilla.</p>
          <ul>{FUNGERAR.map((t) => <li key={t}>{t}</li>)}</ul>
          <p className="pg-igen__slut">Sådana grupper formas av hur människorna i dem möter varandra. Det går att förstå och att öva på, och det är vad UGL handlar om.</p>
          <div className="pg-djup">
            <div>
              <h3>Ordet fördelas</h3>
              <p>Forskaren Anita Woolley och hennes kollegor lät 699 personer lösa uppgifter i små grupper. Hur väl en grupp klarade sig hängde inte starkt ihop med hur smarta deltagarna var var för sig. Det hängde mer ihop med att ordet fördelades jämnt och att människorna i gruppen kunde läsa av varandra.</p>
            </div>
            <div>
              <h3>Det är tryggt att fråga</h3>
              <p>Forskaren Amy Edmondson undersökte 51 arbetslag i ett företag. Där det kändes tryggt att fråga, be om hjälp och ta upp misstag lärde sig arbetslagen mer. Hon kallar det psykologisk trygghet, och det märktes också i hur väl arbetet gick.</p>
            </div>
          </div>
          <p className="pg-vid"><b>Läs vidare</b><Link href="/blogg/vad-ar-gruppdynamik">Vad är gruppdynamik?</Link></p>
        </div>
      </section>

      <aside className="pg-exempel">
        <div className="pg-in">
          <b>Exempel</b>
          <p>Sara leder ett projekt med sju personer. På ett möte väntar hon med sin egen åsikt och frågar de andra först. Två som brukar vara tysta berättar vad de har sett. Det är samma grupp och samma fråga, men ett annat samtal. Det började med att en person gjorde något annorlunda.</p>
        </div>
      </aside>

      <section className="pg-varfor" id="varfor">
        <div className="pg-in pg-varfor__topp">
          <h2 className="pg-h2">Varför UGL gör dig effektivare i en grupp</h2>
          <p>Du påverkar alltid gruppen du är i, och gruppen påverkar dig. Ju bättre du ser det, desto lättare blir det att välja hur du vill agera.</p>
        </div>
        <figure>
          <div className="pg-modell">
            <div><b>Du</b><span>Hur du är och vad du kan</span></div>
            <div><b>Dina beteenden</b><span>Det du kan välja och träna på</span></div>
            <div><b>Gruppen</b><span>Människorna och läget</span></div>
          </div>
          <figcaption className="pg-in">Bakom kursen finns Försvarshögskolans ledarskapsmodell, som bygger på forskning. Den säger i korthet att ledarskap är beteenden. Förenklad figur av UGL Sverige, efter Larsson, Lundin och Zander (2023).</figcaption>
        </figure>
        <div className="pg-in"><div className="pg-djup">
          <div>
            <h3>Så läser du figuren</h3>
            <p>Du tar med dig erfarenheter, vanor och kunskaper in i varje grupp. Gruppen har sina egna vanor, och läget kan vara lugnt eller pressat. Däremellan finns det du gör: hur du lyssnar, frågar, säger ifrån och tar ansvar.</p>
          </div>
          <div>
            <h3>Varför just beteenden?</h3>
            <p>Vem du är går sällan att byta ut, och läget kan du inte alltid välja. Ett beteende kan du däremot pröva, se vad det leder till och justera. Därför går det att bli bättre på att samarbeta och leda, var du än börjar.</p>
          </div>
        </div></div>
        <div className="pg-in pg-tre pg-roller">
          <div><h3>Som gruppmedlem</h3><p>Du bidrar mer medvetet. Du säger vad du menar och lyssnar på vad andra menar.</p></div>
          <div><h3>Som medarbetare</h3><p>Du tar ansvar för mer än din egen uppgift. Du stöttar kollegor och chef, och tar upp det som skaver.</p></div>
          <div><h3>Som ledare</h3><p>Du är ett föredöme, visar omtanke och får andra att vilja bidra. Det gäller också dig som leder utan att vara chef.</p></div>
        </div>
      </section>

      <aside className="pg-ul">
        <div className="pg-in">
          <div>
            <h2>Nyfiken på att leda utifrån modellen?</h2>
            <p>Utvecklande ledarskap (UL) är Försvarshögskolans kurs för dig som vill arbeta vidare med ditt eget sätt att leda.</p>
          </div>
          <Link href="/kontakt#ul" className="pg-lank">Jag är intresserad av UL</Link>
        </div>
      </aside>

      <section className="pg-vem" id="for-vem">
        <div className="pg-in">
          <div className="pg-vem__text">
            <h2 className="pg-h2">Vem är UGL till för?</h2>
            <p className="pg-ingress">För dig som arbetar med andra. Du behöver inte vara chef. I samma grupp kan det finnas en specialist, en nybliven chef och någon som har lett i tjugo år.</p>
            <h3>Medarbetare och specialist</h3>
            <p>Du vill samarbeta bättre, våga säga ifrån och förstå varför vissa möten skaver. Det du kan kommer till nytta först när det når fram till andra.</p>
            <h3>Ny chef eller projektledare</h3>
            <p>Du har fått ansvar för en grupp och vill stå tryggt i rollen. Det kan vara ovant att leda människor som nyss var dina kollegor.</p>
            <h3>Erfaren chef</h3>
            <p>Du har lett länge och vill se på ditt ledarskap med nya ögon. Med åren blir vanorna starka, och det är sällan någon berättar hur de märks för andra.</p>
            <p className="pg-vid"><b>Läs vidare</b><Link href="/blogg/maste-man-vara-chef-for-att-ga-ugl">Måste man vara chef för att gå UGL?</Link></p>
          </div>
          <div className="pg-vanta">
            <h3>När är det bättre att vänta?</h3>
            <p>Kursen är känslomässigt krävande, så du behöver vara i balans när du går. Mår du dåligt just nu eller är mitt i en kris är det klokt att vänta och ta hand om det först. Kursen finns kvar.</p>
            <p>Vänta också om du inte kan vara med hela veckan. Det går inte att komma och gå.</p>
            <p>Är du osäker? Då pratar vi igenom det.</p>
            <a href={`tel:${SITE.phoneIntl}`} className="pg-kn pg-kn--ljus">Ring {SITE.phone}</a>
          </div>
        </div>
      </section>

      <section className="pg-omraden" id="omraden">
        <div className="pg-in">
          <h2 className="pg-h2">Vad handlar kursen om?</h2>
          <p className="pg-ingress">Kursen rör sig inom områden som hänger ihop, precis som de gör på jobbet. Till varje område finns en fråga att fundera på redan nu.</p>
        </div>
        <div className="pg-plattor">
          <div><h3>Självkännedom</h3><p>Vad som styr hur du agerar, och vad det betyder för andra.</p><p className="pg-fraga">Vad gör du när du blir pressad?</p></div>
          <div><h3>Kommunikation</h3><p>Att säga det du menar, och att ge och ta emot feedback som går att använda.</p><p className="pg-fraga">När sa du senast vad du tyckte, så att det gick fram?</p></div>
          <div><h3>Gruppen</h3><p>Hur roller, normer, konflikter och beslut påverkar ett samarbete.</p><p className="pg-fraga">Vem hörs mest i din grupp, och vem saknar du?</p></div>
          <div><h3>Ledarskap</h3><p>Hur olika sätt att leda påverkar människor och resultat.</p><p className="pg-fraga">Vem leder när chefen inte är i rummet?</p></div>
        </div>
      </section>

      <section className="pg-nytta" id="nytta">
        <div className="pg-in">
          <div>
            <h2 className="pg-h2">Vad har du nytta av efteråt?</h2>
            <p className="pg-ingress">Skillnaden ska märkas i din vardag. Det här vill kursen ge dig:</p>
            <ul>
              <li>Du tar upp saker medan de fortfarande är små.</li>
              <li>Du ger feedback som den andra kan använda, och kan ta emot den själv.</li>
              <li>Du märker när en grupp har kört fast och vet mer om vad som kan hjälpa.</li>
              <li>Du känner igen dina egna reaktioner och kan välja hur du agerar.</li>
            </ul>
            <p>En kurs gör inte jobbet åt dig. Det du lär dig behöver användas hemma i din egen grupp, gärna med stöd av din chef och dina kollegor.</p>
            <h3>Så tar du med dig det hem</h3>
            <p>Berätta för din chef och en kollega vad du vill öva på. Välj en sak och en situation som återkommer, till exempel veckomötet. Be om återkoppling efter några veckor. En liten sak som blir av ger ofta mer än många goda föresatser.</p>
          </div>
          <div className="pg-studie">
            <h3>Vad forskningen säger</h3>
            <dl>
              <div><dt>chefer som gått UGL följdes upp</dt><dd>61</dd></div>
              <div><dt>av deras medarbetare fick svara</dt><dd>318</dd></div>
            </dl>
            <p>Resultaten talar för att det finns goda chanser till ett bättre ledarskap i medarbetarnas ögon. Studien var liten och saknade jämförelsegrupp, så den är ett gott tecken och inget löfte.</p>
            <Link href="/forskning" className="pg-lank">Läs mer om forskningen</Link>
          </div>
        </div>
      </section>

      <section className="pg-undrar" id="undrar">
        <div className="pg-undrar__bild"><Image src={skogen} alt="Stig genom tallskog" fill sizes="(min-width: 900px) 50vw, 100vw" /></div>
        <div className="pg-undrar__text">
          <h2 className="pg-h2">Det är klart att du undrar</h2>
          <p className="pg-ingress">Att tveka inför UGL är rimligt. Du ska säga ja till något nytt, tillsammans med människor du inte har träffat. Här är raka svar.</p>
          {UNDRAR.map((u) => (
            <div key={u.fraga}>
              <h3>{u.fraga}</h3>
              {u.svar.map((t) => <p key={t}>{t}</p>)}
              <p><strong>{u.slut}</strong></p>
            </div>
          ))}
          <p className="pg-vid"><b>Läs vidare</b><Link href="/blogg/varfor-gar-ugl-i-framlingsgrupp">Varför går UGL i främlingsgrupp?</Link></p>
        </div>
      </section>

      <section className="pg-bakom" id="bakom">
        <div className="pg-in">
          <h2 className="pg-h2">Vem står bakom UGL?</h2>
          <p className="pg-ingress">Försvarshögskolan äger UGL, utvecklar kursen och utbildar alla handledare. Kursen vilar på forskning om ledarskap och om hur grupper fungerar.</p>
          <ol className="pg-tre">
            <li><b>1981</b>UGL börjar användas inom Försvarsmakten.</li>
            <li><b>2000</b>Försvarshögskolan tar över ansvaret för kursen.</li>
            <li><b>2022</b>Den senaste större omarbetningen görs.</li>
          </ol>
          <div className="pg-djup">
            <div>
              <h3>Forskningen bakom</h3>
              <p>Försvarshögskolan använder samma ledarskapsmodell i UGL och i kursen Utvecklande ledarskap. Den beskrivs av Larsson, Lundin och Zander i boken Ledarskapsmodellen 2.0 från 2023.</p>
            </div>
            <div>
              <h3>Vår roll</h3>
              <p>UGL Sverige är inte en del av Försvarshögskolan. Vi samlar öppna kursveckor från flera arrangörer och hjälper dig att hitta en som passar. <Link href="/om-oss">Så arbetar vi</Link></p>
            </div>
          </div>
        </div>
      </section>

      <section className="pg-infor" id="infor-beslutet">
        <div className="pg-infor__text">
          <h2 className="pg-h2">Så förbereder du dig</h2>
          <p>Du behöver inga förkunskaper. Det som hjälper mest är att du kan vara med på riktigt. Ordna så att någon täcker för dig på jobbet, och berätta hemma att du är svårare att nå den här veckan. Fundera också på vad du vill få ut av kursen.</p>
        </div>
        <div className="pg-blad">
          <h3>Fråga dig själv innan du bokar</h3>
          {["Vad vill jag bli bättre på när jag arbetar med andra?", "I vilken grupp skulle det göra störst skillnad?", "Kan jag vara med hela veckan, utan att jobba vid sidan av?", "Är jag i balans just nu?", "Vem kan stötta mig när jag kommer hem?"].map((t) => (
            <label key={t}><input type="checkbox" /><span>{t}</span></label>
          ))}
          <p>Ta gärna med svaren till den som ska godkänna kursen. De visar varför du vill gå.</p>
        </div>
      </section>

      <section className="pg-fragor" id="fragor">
        <div className="pg-in">
          <h2 className="pg-h2">Vanliga frågor</h2>
          <div>{FRAGOR.map(([q, a], i) => <details key={q} open={i === 0}><summary>{q}</summary><p>{a}</p></details>)}
            <p className="pg-vid"><b>Läs vidare</b><Link href="/blogg/vad-ingar-i-priset-pa-en-ugl-kurs">Vad ingår i priset på en UGL-kurs?</Link></p>
          </div>
        </div>
      </section>

      <section className="pg-korthet" aria-labelledby="korthet">
        <div className="pg-in">
          <h2 id="korthet">En fråga att ta med dig</h2>
          <p>Hur påverkar du de grupper du är med i, även när du inte säger något?</p>
          <h3>Det viktigaste i korthet</h3>
          <ul className="pg-tre">
            <li>UGL är en utbildning från Försvarshögskolan om dig i samspel med andra.</li>
            <li>Den passar alla roller och kräver inga förkunskaper.</li>
            <li>Du bestämmer själv vad du delar.</li>
          </ul>
        </div>
      </section>

      <section className="pg-kallor" aria-label="Källor, skribent och mer läsning">
        <div className="pg-in">
          <div>
            <h2>Källor</h2>
            <ul>
              <li>Försvarshögskolan, information om UGL. <a href="https://www.fhs.se" rel="noopener">fhs.se</a></li>
              <li>Edmondson, A. (1999). <a href="https://doi.org/10.2307/2666999" rel="noopener">Psychological safety and learning behavior in work teams</a>. Administrative Science Quarterly, 44(2), 350–383.</li>
              <li>Larsson, G., Lundin, J. och Zander, A. (2023). Ledarskapsmodellen 2.0. Studentlitteratur.</li>
              <li>Sandahl, C., Larsson, G., Lundin, J. och Söderhjelm, T. M. (2019). <a href="https://doi.org/10.1108/LODJ-09-2018-0324" rel="noopener">The experiential understanding group-and-leader managerial course: long-term follow-up</a>. Leadership &amp; Organization Development Journal, 40(2), 151–162.</li>
              <li>Woolley, A. W., Chabris, C. F., Pentland, A., Hashmi, N. och Malone, T. W. (2010). <a href="https://doi.org/10.1126/science.1193147" rel="noopener">Evidence for a collective intelligence factor in the performance of human groups</a>. Science, 330(6004), 686–688.</li>
            </ul>
          </div>
          <div id="skribent">
            <h2>Om skribenten</h2>
            <p>{SITE.person} är UGL-handledare, certifierad av Försvarshögskolan, och driver UGL Sverige. <a href={SITE.personLinkedin} rel="noopener">LinkedIn</a></p>
          </div>
          <div>
            <h2>Läs vidare</h2>
            <ul>
              <li><Link href="/blogg/maste-man-vara-chef-for-att-ga-ugl">Måste man vara chef för att gå UGL?</Link></li>
              <li><Link href="/forskning">Vad forskningen säger om UGL</Link></li>
              <li><Link href="/kurser">Alla öppna kursveckor</Link></li>
            </ul>
          </div>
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
          <details className="pg-webb" id="prata">
            <summary>Vill du höra mer först? Anmäl dig till ett öppet webinar med en handledare</summary>
            <div>
              <p>Det är online, tar 30 minuter och kostar inget. Du kan ställa dina frågor, även anonymt i chatten. Anmäl dig så får du datum för nästa tillfälle.</p>
              <div className="pg-form"><Formular typ="webinar" knapp="Anmäl mig" not="Vi mejlar dig datum och länk. Adressen används bara till det." tack="Tack. Vi mejlar dig datum och länk till nästa webinar." /></div>
            </div>
          </details>
          <p className="pg-foto">Foto: <a href="https://commons.wikimedia.org/wiki/File:Landvettersj%C3%B6n_in_the_afternoon.jpg" rel="noopener">Landvettersjön</a>, Mart de Groot, <a href="https://creativecommons.org/licenses/by/4.0/deed.sv" rel="noopener">CC BY 4.0</a>. <a href="https://commons.wikimedia.org/wiki/File:Skeviks_naturreservat_1.jpg" rel="noopener">Skeviks naturreservat</a>, Niklas Henriksson, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.sv" rel="noopener">CC BY-SA 4.0</a>. Bilderna är beskurna och mörkare än originalen.</p>
        </div>
      </section>
    </div>
  );
}
