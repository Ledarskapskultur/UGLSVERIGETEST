import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { Formular } from "@/components/Formular";
import { GuideHuvud } from "@/components/GuideHuvud";
import { ModellFigur } from "@/components/ModellFigur";
import { breadcrumbLd } from "@/lib/schema";
import { absUrl, SITE } from "@/lib/site";
import { kommande, formatKr } from "@/data/kurser";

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

const INNEHALL = [
  ["kanner-igen", "Känner du igen dig?"],
  ["varfor", "Varför UGL gör dig effektivare"],
  ["for-vem", "Vem är UGL till för?"],
  ["omraden", "Vad handlar kursen om?"],
  ["nytta", "Vad har du nytta av efteråt?"],
  ["undrar", "Det är klart att du undrar"],
  ["bakom", "Vem står bakom UGL?"],
  ["infor-beslutet", "Fråga dig själv innan du bokar"],
  ["fragor", "Vanliga frågor"],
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
    <>
      <JsonLd data={breadcrumbLd([{ name: "Start", path: "/" }, { name: "Vad är UGL?", path: "/vad-ar-ugl" }])} />
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: "Vad är UGL?", description: BESKRIVNING, inLanguage: "sv",
        datePublished: "2026-10-30", dateModified: UPPDATERAD, mainEntityOfPage: absUrl("/vad-ar-ugl"),
        author: { "@type": "Person", name: SITE.person, jobTitle: SITE.personTitle, sameAs: [SITE.personLinkedin] },
        publisher: { "@id": SITE.url + "/#organization" },
        about: { "@type": "Course", name: "UGL, Utveckling av grupp och ledare", description: BESKRIVNING, provider: { "@type": "CollegeOrUniversity", name: "Försvarshögskolan", url: "https://www.fhs.se" } },
      }} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FRAGOR.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) }} />

      <GuideHuvud
        sokvag={[{ namn: "Start", href: "/" }, { namn: "Vad är UGL?" }]}
        etikett="Utveckling av grupp och ledare"
        rubrik="Vad är UGL?"
        forVem="För dig som har blivit tipsad om UGL, funderar på att gå eller ska avgöra om kursen passar någon annan."
        skribent={<>Av <a href="#skribent">{SITE.person}</a>, UGL-handledare. Uppdaterad {UPPDATERAD}. 7 minuters läsning.</>}
        ruta={
          <dl className="gfakta">
            <div><dt>Längd</dt><dd>Fem dagar i följd, måndag till fredag</dd></div>
            <div><dt>Plats</dt><dd>Kursgård, med boende och måltider</dd></div>
            <div><dt>Grupp</dt><dd>8 till 12 deltagare som inte känner varandra</dd></div>
            <div><dt>Ledning</dt><dd>Två handledare, certifierade av Försvarshögskolan</dd></div>
            <div><dt>Förkunskaper</dt><dd>Inga</dd></div>
            <div><dt>Pris</dt><dd>{lagst} till {hogst} exklusive moms</dd></div>
          </dl>
        }
      >
        <div className="gh__knappar">
          <Link href="/kurser" className="knapp knapp--mork">Se kursveckorna</Link>
          <a href="#prata" className="knapp knapp--kant">Prata med en handledare</a>
        </div>
      </GuideHuvud>

      <div className="guide-sida">
        <div className="wrap guide-sida__in">
          <nav className="innehall" aria-label="Innehåll på sidan">
            <b>Innehåll</b>
            <ol>{INNEHALL.map(([id, t]) => <li key={id}><a href={`#${id}`}>{t}</a></li>)}</ol>
          </nav>

          <article className="gtext">
            <section className="gsamm" aria-labelledby="sammanfattning">
              <h2 id="sammanfattning">Sammanfattning</h2>
              <p>UGL står för Utveckling av grupp och ledare. Det är en utbildning från Försvarshögskolan om hur människor påverkar varandra i grupp. Syftet är att du ska bli effektivare som gruppmedlem, medarbetare och ledare. Kursen passar dig som arbetar med andra, oavsett om du är chef eller inte.</p>
            </section>

            <section id="kanner-igen">
              <h2>Känner du igen dig?</h2>
              <p>Skälet att gå UGL är ofta vardagligt. Något i samarbetet fungerar inte som du vill.</p>
              <ul className="igen">
                <li>På mötet pratar samma två personer. Resten tystnar.</li>
                <li>Du har en åsikt, men säger den först efteråt i korridoren.</li>
                <li>En konflikt ligger kvar i gruppen. Alla vet om den, men ingen tar upp den.</li>
                <li>Du har blivit chef över dina tidigare kollegor.</li>
                <li>Gruppen trivs ihop, men kommer inte vidare.</li>
              </ul>
              <p>Då räcker det sällan med en ny agenda eller ett nytt verktyg. Det handlar om hur människor påverkar varandra, och det går att bli bättre på.</p>
              <aside className="gexempel">
                <b>Exempel</b>
                <p>Sara leder ett projekt med sju personer. Mötena är trevliga, men besluten görs om veckan efter. Hon har provat tydligare agendor och fler avstämningar. Det hon egentligen undrar är varför ingen säger vad de tycker medan alla sitter i rummet, och vad hon själv gör som bidrar till det.</p>
              </aside>
            </section>

            <section id="varfor">
              <h2>Varför UGL gör dig effektivare i en grupp</h2>
              <p>UGL utgår från en enkel tanke. Du påverkar alltid gruppen du är i, och gruppen påverkar dig. Ju bättre du ser det, desto lättare blir det att välja hur du vill agera.</p>
              <p>Bakom kursen finns Försvarshögskolans ledarskapsmodell, som bygger på forskning. Den säger i korthet att ledarskap är beteenden. Hur du agerar beror både på dig själv och på gruppen och läget du befinner dig i.</p>
              <ModellFigur />
              <p>Därför är UGL användbart i alla roller:</p>
              <dl className="roller">
                <div><dt>Som gruppmedlem</dt><dd>Du bidrar mer medvetet. Du säger vad du menar och lyssnar på vad andra menar.</dd></div>
                <div><dt>Som medarbetare</dt><dd>Du tar ansvar för mer än din egen uppgift. Du stöttar kollegor och chef, och tar upp det som skaver.</dd></div>
                <div><dt>Som ledare</dt><dd>Du är ett föredöme, visar omtanke och får andra att vilja bidra. Det gäller också dig som leder utan att vara chef.</dd></div>
              </dl>
              <aside className="ulrad">
                <div>
                  <h3>Nyfiken på att leda utifrån modellen?</h3>
                  <p>Utvecklande ledarskap (UL) är Försvarshögskolans kurs för dig som vill arbeta vidare med ditt eget sätt att leda. Hör av dig, så berättar vi mer.</p>
                </div>
                <Link href="/kontakt#ul" className="textlank">Jag är intresserad av UL</Link>
              </aside>
            </section>

            <section id="for-vem">
              <h2>Vem är UGL till för?</h2>
              <p>För dig som arbetar med andra. Du behöver inga förkunskaper och du behöver inte vara chef. I samma grupp kan det finnas en specialist, en nybliven chef och någon som har lett i tjugo år.</p>
              <dl className="roller">
                <div><dt>Medarbetare och specialist</dt><dd>Du vill samarbeta bättre, våga säga ifrån och förstå varför vissa möten skaver.</dd></div>
                <div><dt>Ny chef eller projektledare</dt><dd>Du har fått ansvar för en grupp och vill stå tryggt i rollen.</dd></div>
                <div><dt>Erfaren chef</dt><dd>Du har lett länge och vill se på ditt ledarskap med nya ögon.</dd></div>
              </dl>
              <h3>När är det bättre att vänta?</h3>
              <p>Kursen är känslomässigt krävande, så du behöver vara i balans när du går. Mår du dåligt just nu eller är mitt i en kris är det klokt att vänta och ta hand om det först. Kursen finns kvar.</p>
              <p>Vänta också om du inte kan vara med hela veckan. Det går inte att komma och gå.</p>
              <p>Är du osäker? <a href={`tel:${SITE.phoneIntl}`}>Ring oss på {SITE.phone}</a> så pratar vi igenom det.</p>
            </section>

            <section id="omraden">
              <h2>Vad handlar kursen om?</h2>
              <p>Kursen rör sig inom områden som hänger ihop, precis som de gör på jobbet.</p>
              <dl className="roller">
                <div><dt>Självkännedom</dt><dd>Vad som styr hur du agerar, och vad det betyder för andra.</dd></div>
                <div><dt>Kommunikation</dt><dd>Att säga det du menar, och att ge och ta emot feedback som går att använda.</dd></div>
                <div><dt>Gruppen</dt><dd>Hur roller, normer, konflikter och beslut påverkar ett samarbete.</dd></div>
                <div><dt>Ledarskap</dt><dd>Hur olika sätt att leda påverkar människor och resultat.</dd></div>
              </dl>
            </section>

            <section id="nytta">
              <h2>Vad har du nytta av efteråt?</h2>
              <p>Skillnaden ska märkas i din vardag. Det här vill kursen ge dig:</p>
              <ul className="bockar">
                <li>Du tar upp saker medan de fortfarande är små.</li>
                <li>Du ger feedback som den andra kan använda, och kan ta emot den själv.</li>
                <li>Du märker när en grupp har kört fast och vet mer om vad som kan hjälpa.</li>
                <li>Du känner igen dina egna reaktioner och kan välja hur du agerar.</li>
              </ul>
              <p>En kurs gör inte jobbet åt dig. Det du lär dig behöver användas hemma i din egen grupp, gärna med stöd av din chef och dina kollegor.</p>
              <p>Forskare har följt 61 chefer som gått UGL och frågat 318 av deras medarbetare. Resultaten talar för att det finns goda chanser till ett bättre ledarskap i medarbetarnas ögon. Studien var liten och saknade jämförelsegrupp, så den är ett gott tecken och inget löfte. <Link href="/forskning">Läs mer om forskningen</Link>.</p>
            </section>

            <section id="undrar">
              <h2>Det är klart att du undrar</h2>
              <p>Att tveka inför UGL är rimligt. Du ska säga ja till något nytt, tillsammans med människor du inte har träffat. Här är raka svar.</p>

              <div className="undran">
                <h3>Måste jag dela med mig av privata saker?</h3>
                <p>Många vill veta var gränsen går innan de bokar, och det är en bra fråga att ställa.</p>
                <p>UGL är en utbildning, inte terapi. Du bestämmer själv vad du berättar, och handledarna får inte pressa någon. Det som sägs i gruppen stannar i gruppen. Du får berätta om din egen upplevelse, men inte om någon annans.</p>
                <p><strong>Du kan vara öppen på ditt sätt. Det räcker.</strong></p>
              </div>
              <div className="undran">
                <h3>Varför tar det en hel vecka?</h3>
                <p>En vecka är mycket tid, både för dig och för dem som täcker upp på jobbet.</p>
                <p>Att förändra hur du möter andra går sällan på en förmiddag mellan två möten. Därför hålls veckan ihop, så att du kan lägga det andra åt sidan.</p>
                <p><strong>Välj en vecka som fungerar för dig. Det är bättre att vänta än att vara halvt närvarande.</strong></p>
              </div>
              <div className="undran">
                <h3>Varför känner ingen varandra?</h3>
                <p>Det kan kännas ovant att kliva in i ett rum med bara nya ansikten. Alla andra gör samma sak.</p>
                <p>Ingen är din chef, din kollega eller din kund. Du behöver inte leva upp till någon roll, och ingen i gruppen sitter bredvid dig på måndag.</p>
                <p><strong>Du får vara den du är, utan historik.</strong></p>
              </div>
              <div className="undran">
                <h3>Varför berättar ni inte allt i förväg?</h3>
                <p>Ingen vill tacka ja till något som verkar hemligt. Därför säger vi det rakt ut: syftet, områdena och ramarna är öppna och står på den här sidan. Vad ni gör under veckan berättar vi inte.</p>
                <p>Skälet är att kursen ger mest när du möter den utan facit. Det är som med en bra film. Den blir sämre om någon har berättat slutet.</p>
                <p><strong>Du ska känna dig trygg med ditt beslut. Är det något som gör att du tvekar, fråga oss.</strong></p>
              </div>
            </section>

            <section id="bakom">
              <h2>Vem står bakom UGL?</h2>
              <p>Försvarshögskolan äger UGL sedan år 2000. Den utvecklar kursen och utbildar alla handledare. Dessförinnan användes UGL inom Försvarsmakten, från 1981. Den senaste större omarbetningen gjordes 2022.</p>
              <p>Kursen vilar på forskning om ledarskap och om hur grupper fungerar. Två handledare leder alltid kursen tillsammans, och båda är certifierade av Försvarshögskolan.</p>
              <p>UGL Sverige är inte en del av Försvarshögskolan. Vi samlar öppna kursveckor från flera arrangörer och hjälper dig att hitta en som passar. <Link href="/om-oss">Så arbetar vi</Link>.</p>
            </section>

            <section id="infor-beslutet" className="gmall">
              <h2>Fråga dig själv innan du bokar</h2>
              <ul className="rutor">
                <li>Vad vill jag bli bättre på när jag arbetar med andra?</li>
                <li>I vilken grupp skulle det göra störst skillnad?</li>
                <li>Kan jag vara med hela veckan, utan att jobba vid sidan av?</li>
                <li>Är jag i balans just nu?</li>
                <li>Vem kan stötta mig när jag kommer hem?</li>
              </ul>
              <p>Ta gärna med svaren till den som ska godkänna kursen. De visar varför du vill gå.</p>
            </section>

            <section id="fragor">
              <h2>Vanliga frågor</h2>
              <div className="gfragor">{FRAGOR.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
            </section>

            <section id="kortfattat">
              <h2>Det viktigaste i korthet</h2>
              <ul className="punkter">
                <li>UGL är en utbildning från Försvarshögskolan om dig i samspel med andra.</li>
                <li>Den passar alla roller och kräver inga förkunskaper.</li>
                <li>Du bestämmer själv vad du delar.</li>
              </ul>
              <p className="gfraga"><b>En fråga att ta med dig:</b> hur påverkar du de grupper du är med i, även när du inte säger något?</p>
            </section>

            <section className="gfot">
              <h2>Källor</h2>
              <ul>
                <li>Försvarshögskolan, information om UGL. <a href="https://www.fhs.se" rel="noopener">fhs.se</a></li>
                <li>Larsson, G., Lundin, J. och Zander, A. (2023). Ledarskapsmodellen 2.0. Studentlitteratur.</li>
                <li>Sandahl, C., Larsson, G., Lundin, J. och Söderhjelm, T. M. (2019). <a href="https://doi.org/10.1108/LODJ-09-2018-0324" rel="noopener">The experiential understanding group-and-leader managerial course: long-term follow-up</a>. Leadership &amp; Organization Development Journal, 40(2), 151–162.</li>
              </ul>
              <div id="skribent" className="skribent">
                <h2>Om skribenten</h2>
                <p>{SITE.person} är UGL-handledare, certifierad av Försvarshögskolan, och driver UGL Sverige. <a href={SITE.personLinkedin} rel="noopener">LinkedIn</a></p>
              </div>
              <h2>Läs vidare</h2>
              <ul>
                <li><Link href="/blogg/maste-man-vara-chef-for-att-ga-ugl">Måste man vara chef för att gå UGL?</Link></li>
                <li><Link href="/forskning">Vad forskningen säger om UGL</Link></li>
                <li><Link href="/kurser">Alla öppna kursveckor</Link></li>
              </ul>
            </section>
          </article>
        </div>
      </div>

      <section className="sek sek--sand" id="prata">
        <div className="wrap delad">
          <div>
            <h2 className="rubrik">Möt en handledare innan du bestämmer dig</h2>
            <p className="ingress" style={{ marginTop: 0 }}>Ett öppet webinar online på 30 minuter, utan kostnad. Du får veta mer om UGL och kan ställa dina frågor, även anonymt i chatten.</p>
            <p>Anmäl dig så får du datum för nästa tillfälle. Vill du hellre prata direkt? <a className="textlank" href={`tel:${SITE.phoneIntl}`}>Ring {SITE.phone}</a>.</p>
          </div>
          <div className="ruta"><Formular typ="webinar" knapp="Anmäl mig" not="Vi mejlar dig datum och länk. Adressen används bara till det." tack="Tack. Vi mejlar dig datum och länk till nästa webinar." /></div>
        </div>
      </section>

      <section className="sek sek--vit" aria-labelledby="nasta">
        <div className="wrap avslut">
          <h2 id="nasta" className="rubrik">Ta nästa steg</h2>
          <ul className="avslut__rad">
            <li><b>Boka</b><p>Se veckorna och reservera en plats.</p><Link href="/kurser" className="knapp knapp--gul">Se kursveckorna</Link></li>
            <li><b>Skriv</b><p>Ställ din fråga, så svarar vi.</p><a href={`mailto:${SITE.email}`} className="knapp knapp--kant">Mejla oss</a></li>
            <li><b>Ring</b><p>Prata med oss om vad som passar dig.</p><a href={`tel:${SITE.phoneIntl}`} className="knapp knapp--kant">{SITE.phone}</a></li>
          </ul>
        </div>
      </section>
    </>
  );
}
