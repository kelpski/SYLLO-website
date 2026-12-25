/**
 * Juridiskie dokumenti latviski. MELNRAKSTI, kas gaida juridisku pārskatīšanu.
 * Operatora dati nāk no src/legal.ts, produkta nosaukums — no src/brand.ts.
 */
import { brand } from "@/brand";
import { legal } from "@/legal";
import { PREMIUM_ANNUAL_EUR, PREMIUM_MONTHLY_EUR } from "@/lib/pricing";
import type { LegalDoc } from "../types";

const N = brand.name;
const op = `${legal.companyName}, reģistrācijas numurs ${legal.regNo}, ${legal.address}`;
const eur = (v: number) => `${v.toFixed(2).replace(".", ",")} €`;

const privacy: LegalDoc = {
  title: "Privātuma politika",
  description: `Kā ${N} vāc, izmanto un aizsargā personas datus.`,
  intro: `Šī politika paskaidro, kādus personas datus ${N} apstrādā, kad lieto ${N} lietotnes un vietni, kāpēc, kas mums palīdz un kādas izvēles un tiesības tev ir. Mēs to rakstījām tā, lai to saprastu gan skolēni, gan vecāki.`,
  sections: [
    {
      heading: "Kas ir atbildīgs",
      body: [
        `Pārzinis personas datiem, kas tiek apstrādāti ${N} kontos (mobilajās lietotnēs un tīmekļa lietotnē), ir ${op}. Privātuma jautājumos raksti uz ${legal.email}.`,
        "Par šo mārketinga vietni atbild tas pats operators. Vietne izmanto tikai valodas sīkdatni (skatīt sīkdatņu politiku).",
      ],
    },
    {
      heading: "Kādus datus mēs apstrādājam",
      body: ["Mēs apstrādājam tikai to, kas vajadzīgs tevis izmantotajām funkcijām:"],
      list: [
        "Konta dati: e-pasta adrese, attēlojamais vārds, paroles jaucējvērtība vai pieslēgšanās pakalpojuma ID, valoda, klase un vecuma apstiprinājums.",
        "Tevis ievadītie vai importētie mācību dati: mājasdarbi, kontroldarbi, priekšmeti, stundu saraksts, piezīmes un atgādinājumi. Tos pievieno tu pats — ierakstot vai importējot ekrānuzņēmumu, nokopētu tekstu, PDF vai kalendāra failu.",
        "Kalendāra dati: notikumi no importēta kalendāra faila vai no Google Calendar vai Outlook, ja tos pievieno (glabājam sinhronizācijai vajadzīgās piekļuves pilnvaras un tikai tos notikumus, kas vajadzīgi tava grafika parādīšanai).",
        "AI apstrādes dati: teksts vai attēls, ko nosūti AI funkcijai (piemēram, ekrānuzņēmuma imports vai ziņa asistentam), un rezultāts.",
        "Ierīces dati: paziņojumu pilnvaras, ierīces veids, operētājsistēma un lietotnes versija.",
        "Lietošanas dati: pamata notikumi, kas vajadzīgi pakalpojuma darbībai un uzlabošanai (piemēram, vai imports izdevās), kļūdu ziņojumi un drošības žurnāli.",
        "Abonementa dati: vai tev ir Premium, plāns un atjaunošanas datums. Kartes datus apstrādā maksājumu pakalpojumu sniedzēji, un tie nenonāk mūsu serveros.",
      ],
    },
    {
      heading: "Kāpēc mēs tos apstrādājam un uz kāda tiesiskā pamata",
      list: [
        "Lai sniegtu pakalpojumu, kam pieteicies: konts, grafiks, atgādinājumi, logrīki, sinhronizācija un tevis pieprasītās funkcijas (līguma izpilde, VDAR 6. panta 1. punkta b) apakšpunkts).",
        "Lai darbinātu AI funkcijas, kuras izvēlies izmantot, piemēram, ekrānuzņēmuma nolasīšanu (līguma izpilde; tu nosaki, ko nosūtīt).",
        "Lai sūtītu paziņojumus, kurus ieslēdzi (piekrišana, ko vari atsaukt ierīces vai lietotnes iestatījumos).",
        "Lai uzturētu pakalpojuma drošību, novērstu ļaunprātīgu izmantošanu un labotu kļūdas (leģitīmās intereses, 6. panta 1. punkta f) apakšpunkts).",
        "Lai apstrādātu maksājumus, rēķinus un tiesiskus pieprasījumus (juridisks pienākums, 6. panta 1. punkta c) apakšpunkts).",
      ],
      after: ["Mēs nepārdodam personas datus un neizmantojam tos reklāmai vai profilēšanai ar juridiskām vai līdzīgām sekām."],
    },
    {
      heading: "Bērni un vecāku piekrišana",
      body: [
        `${N} ir veidots skolēniem. Latvijā digitālās piekrišanas vecums ir 13 gadi: skolēni no 13 gadu vecuma var piekrist pakalpojumam paši. Ja tev vēl nav 13 gadu, pirms ${N} lietošanas piekrišana jādod vecākam vai aizbildnim, un mēs varam lūgt viņu to apstiprināt.`,
        "Ja dzīvo citā valstī, piemēro tās digitālās piekrišanas vecumu. Lietotājiem līdz 18 gadiem maksājumi jāveic ar vecāka vai aizbildņa atļauju.",
        "Ja domā, ka bērns līdz 13 gadiem lieto pakalpojumu bez piekrišanas, sazinies ar mums, un mēs kontu dzēsīsim.",
      ],
    },
    {
      heading: "AI funkcijas un datu minimizēšana",
      body: [
        "AI funkcijas saņem tikai to saturu, kas vajadzīgs tavam pieprasījumam, bez tavas e-pasta adreses vai konta ID. Importētie ekrānuzņēmumi pēc apstrādes pēc noklusējuma tiek dzēsti; vari izvēlēties importu paturēt pie uzdevumiem.",
        "AI rezultāti ir ieteikumi. Importētos uzdevumus tu pārbaudi pirms saglabāšanas, un importētās skolotāju instrukcijas tiek saglabātas tieši tā, kā tās ievadīji.",
      ],
    },
    {
      heading: "Pakalpojumu sniedzēji (apstrādātāji)",
      body: ["Mēs izmantojam šos pakalpojumu sniedzējus, kas apstrādā datus mūsu vārdā saskaņā ar datu apstrādes līgumiem:"],
      list: [
        "Supabase: datubāze, autentifikācija un privāta failu krātuve, mitināta ES (Īrijā).",
        "Vercel: vietnes un tīmekļa lietotnes mitināšana.",
        "OpenAI: AI funkcijas (ekrānuzņēmumu un teksta imports, asistents, palīdzība mācībās) ar iepriekš aprakstīto datu minimizēšanu.",
        "Expo: paziņojumu piegāde mobilajām lietotnēm.",
        "Stripe un RevenueCat: maksājumi un abonementi, kad maksas plāni tiks ieslēgti. Apple un Google apstrādā pirkumus lietotņu veikalos saskaņā ar saviem noteikumiem.",
        "Sentry: kļūdu uzraudzība, ja ieslēgta.",
      ],
    },
    {
      heading: "Datu nosūtīšana ārpus EEZ",
      body: [
        "Daži pakalpojumu sniedzēji atrodas ārpus Eiropas Ekonomikas zonas vai var piekļūt datiem no turienes. Šādos gadījumos izmantojam aizsardzības pasākumus, piemēram, Eiropas Komisijas līguma standartklauzulas (un, ja piemērojams, ES–ASV Datu privātuma regulējumu).",
      ],
    },
    {
      heading: "Cik ilgi glabājam datus",
      list: [
        "Konta un mācību dati: kamēr konts ir aktīvs. Kad dzēs kontu, tas nekavējoties tiek dzēsts no aktīvajām sistēmām un 30 dienu laikā — no rezerves kopijām.",
        "Importētie ekrānuzņēmumi: pēc noklusējuma dzēsti pēc apstrādes.",
        "Drošības žurnāli un kļūdu ziņojumi: līdz 90 dienām, ja vien tie nav vajadzīgi incidenta izmeklēšanai.",
        "Maksājumu un rēķinu ieraksti: tik ilgi, cik to prasa grāmatvedības likumi.",
      ],
    },
    {
      heading: "Tavas tiesības un kā tās izmantot",
      body: [
        "Tev ir tiesības piekļūt saviem datiem, tos labot, eksportēt un dzēst, ierobežot apstrādi vai iebilst pret to un jebkurā laikā atsaukt piekrišanu.",
        `Lietotnē: „Iestatījumi” → „Konts” → „Eksportēt datus” lejupielādē tavu datu kopiju, un „Iestatījumi” → „Konts” → „Dzēst kontu” tos dzēš. Visam citam raksti uz ${legal.email}. Mēs atbildam viena mēneša laikā.`,
        `Tev ir arī tiesības iesniegt sūdzību uzraudzības iestādei. Latvijā tā ir ${legal.authority.name.lv}, ${legal.authority.url}.`,
      ],
    },
    {
      heading: "Drošība",
      body: [
        "Dati pārsūtīšanas laikā ir šifrēti (HTTPS/TLS). Faili glabājas privātā krātuvē un tiek kopīgoti tikai ar īslaicīgām saitēm. Piekļuves kontrole rindu līmenī datubāzē nodrošina, ka katrs konts piekļūst tikai saviem datiem, un servera atslēgas nekad nenonāk lietotnēs vai pārlūkos.",
        "Neviena sistēma nav pilnīgi droša, un mums nav drošības sertifikātu. Ja notiks personas datu aizsardzības pārkāpums, par to informēsim iestādi un skartos lietotājus, kad to prasa likums.",
      ],
    },
    {
      heading: "Skolu sistēmas",
      body: [
        `${N} nav saistīts ar E-klasi vai citām skolu sistēmām un nekad neprasa tavu E-klases lietotājvārdu vai paroli. Automātiskās E-klases sinhronizācijas vēl nav; ja tā tiks pievienota, tā darbosies tikai ar oficiālu atļauju un tavu piekrišanu.`,
      ],
    },
    {
      heading: "Izmaiņas",
      body: ["Mēs atjaunināsim šo politiku, pakalpojumam attīstoties, un par būtiskām izmaiņām paziņosim lietotnē, pirms tās stājas spēkā."],
    },
  ],
};

const terms: LegalDoc = {
  title: "Lietošanas noteikumi",
  description: `${N} lietošanas noteikumi.`,
  intro: `Šie noteikumi ir vienošanās starp tevi un ${legal.companyName} („mēs”) par ${N} lietotņu un vietnes lietošanu. Lūdzu, lasi tos kopā ar privātuma politiku.`,
  sections: [
    {
      heading: "Kas var lietot pakalpojumu",
      body: [
        `${N} ir paredzēts skolēniem. Kontu vari izveidot, ja tev ir vismaz 13 gadi, vai jaunāks — ar vecāka vai aizbildņa piekrišanu. Ja tev vēl nav 18 gadu, lūdzu, pārliecinies, ka vecāks vai aizbildnis piekrīt šiem noteikumiem kopā ar tevi.`,
      ],
    },
    {
      heading: "Tavs konts",
      body: ["Glabā savus pieslēgšanās datus drošībā un paziņo mums, ja domā, ka kāds cits izmantojis tavu kontu. Tu esi atbildīgs par darbībām savā kontā."],
    },
    {
      heading: "Tavs saturs",
      body: [
        "Tevis pievienotie mājasdarbi, piezīmes, importi un cits saturs paliek tavs. Tu atļauj mums to glabāt un apstrādāt tikai tādēļ, lai sniegtu tev pakalpojumu. Importē tikai materiālus, kurus drīksti izmantot, un neimportē citu cilvēku personas datus.",
      ],
    },
    {
      heading: "Pieņemama lietošana",
      body: ["Tu apņemies:"],
      list: [
        "neizmantot pakalpojumu, lai pārkāptu likumu vai savas skolas noteikumus;",
        "nemēģināt bez atļaujas piekļūt citu cilvēku kontiem vai mūsu sistēmām;",
        "netraucēt, nepārslogot un neatšifrēt pakalpojumu un neievākt no tā datus ar automatizētiem rīkiem;",
        "neizmantot AI funkcijas kaitīga satura radīšanai vai darbu iesniegšanai, kas nav tavi.",
      ],
    },
    {
      heading: "AI funkcijas",
      body: [
        "AI rezultāti var būt kļūdaini vai nepilnīgi. Svarīgu informāciju, piemēram, termiņus un kontroldarbu tēmas, pārbaudi pie skolotāja vai skolā. Bezmaksas un Premium plāniem ir lietošanas limiti, kas norādīti lietotnē.",
      ],
    },
    {
      heading: "E-klase un citi pakalpojumi",
      body: [
        `${N} ir neatkarīgs un nav saistīts ar E-klasi, E-klase to neatbalsta un ar to nav savienots. Mēs nekad neprasām tavu E-klases paroli. Automātiskās E-klases sinhronizācijas vēl nav. Uz kalendāriem un citiem pievienotajiem pakalpojumiem attiecas to pašu noteikumi.`,
      ],
    },
    { heading: "Premium", body: ["Uz maksas plāniem attiecas abonēšanas noteikumi, kas ir šo noteikumu daļa."] },
    {
      heading: "Pieejamība un izmaiņas",
      body: [
        "Mēs cenšamies, lai pakalpojums būtu pieejams un precīzs, taču tā darbība var tikt pārtraukta vai mainīties. Par izmaiņām, kas tevi būtiski ietekmē, paziņosim iepriekš.",
      ],
    },
    {
      heading: "Vienošanās izbeigšana",
      body: [
        "Tu vari pārtraukt pakalpojuma lietošanu un dzēst kontu jebkurā laikā. Mēs varam apturēt vai slēgt kontus, kas nopietni vai atkārtoti pārkāpj šos noteikumus; ja iespējams, vispirms brīdināsim un paskaidrosim iemeslu.",
      ],
    },
    {
      heading: "Atbildība",
      body: [
        "Ciktāl to atļauj likums, mēs neatbildam par netiešiem zaudējumiem, piemēram, nokavētu termiņu vai zemāku atzīmi. Nekas šajos noteikumos neierobežo atbildību, ko nevar ierobežot ar likumu, vai tavas patērētāja tiesības.",
      ],
    },
    {
      heading: "Piemērojamie likumi un strīdi",
      body: [
        `Šos noteikumus regulē Latvijas Republikas tiesību akti, neatņemot tavas mītnes valsts obligāto patērētāju aizsardzību. Vispirms sazinies ar mums: ${legal.email}; patērētāji Latvijā var vērsties arī Patērētāju tiesību aizsardzības centrā (PTAC).`,
      ],
    },
    { heading: "Operators", body: [op, legal.email] },
  ],
};

const cookies: LegalDoc = {
  title: "Sīkdatņu politika",
  description: `Kuras sīkdatnes ${N} izmanto un kāpēc.`,
  intro: "Šajā lapā uzskaitītas sīkdatnes un līdzīgā krātuve, ko vietne un tīmekļa lietotne patiešām izmanto.",
  sections: [
    {
      heading: "Vietne",
      body: ["Mārketinga vietne izmanto vienu sīkdatni, kas ir obligāti nepieciešama tevis izvēlētajai valodai:"],
      list: [`${brand.slug}-locale: atceras latviešu vai angļu valodu. Tiek glabāta 12 mēnešus. (Sīkdatnes ar vecākiem nosaukumiem — ${brand.legacySlugs.map((s) => `${s}-locale`).join(" un ")} — var tikt nolasītas vienu reizi un aizstātas.)`],
    },
    {
      heading: "Tīmekļa lietotne",
      body: ["Kad pieslēdzies tīmekļa lietotnei, tā izmanto tikai nepieciešamās sīkdatnes vai lokālo krātuvi:"],
      list: [
        "Autentifikācijas sesija (Supabase): ļauj droši palikt pieslēgtam. Tiek dzēsta, kad atslēdzies vai sesija beidzas.",
        `${brand.slug}-locale: tava valodas izvēle.`,
      ],
    },
    {
      heading: "Ko mēs neizmantojam",
      body: [
        "Nav reklāmas sīkdatņu, nav izsekošanas starp vietnēm un nav trešo pušu analītikas sīkdatņu. Ja kādreiz pievienosim neobligātu analītiku, vispirms lūgsim piekrišanu un atjaunināsim šo lapu.",
      ],
    },
    {
      heading: "Sīkdatņu pārvaldība",
      body: [
        "Sīkdatnes vari dzēst vai bloķēt pārlūkā. Ja bloķēsi sesijas sīkdatni, nevarēsi palikt pieslēgts tīmekļa lietotnei; ja bloķēsi valodas sīkdatni, vietne katrā apmeklējumā izvēlēsies valodu pēc pārlūka iestatījumiem.",
      ],
    },
  ],
};

const subscriptionTerms: LegalDoc = {
  title: "Abonēšanas noteikumi",
  description: `Kā darbojas ${N} Premium norēķini, atjaunošana, atcelšana un atmaksa.`,
  intro: `Šie noteikumi attiecas uz maksas ${N} Premium abonementiem. Bezmaksas plānam maksājums nav vajadzīgs.`,
  sections: [
    {
      heading: "Plāni un cenas",
      body: [
        `Premium maksā ${eur(PREMIUM_MONTHLY_EUR)} mēnesī vai ${eur(PREMIUM_ANNUAL_EUR)} gadā. Cenas norādītas eiro; nodokļi tiek parādīti pirms apmaksas. Premium ietver sākuma ekrāna logrīkus, augstākus AI limitus (piemēram, 150 asistenta ziņas dienā un 100 AI importus mēnesī), palīdzību mācībās un plānošanu līdz 4 nedēļām uz priekšu. Premium nav neierobežots; pašreizējie limiti ir norādīti lietotnē.`,
      ],
    },
    {
      heading: "Kur iegādāties",
      body: [
        "Abonēt vari iPhone vai Android lietotnē (norēķinus veic Apple vai Google) vai tīmeklī (norēķinus veic mūsu maksājumu pakalpojumu sniedzējs). No iegādes vietas atkarīgs, kā notiek norēķini, atcelšana un atmaksa.",
      ],
    },
    {
      heading: "Atjaunošana",
      body: ["Abonements automātiski atjaunojas katra perioda beigās, līdz to atcel. Par cenas izmaiņām paziņosim iepriekš, un tu varēsi atcelt, pirms jaunā cena stājas spēkā."],
    },
    {
      heading: "Atcelšana",
      list: [
        "App Store: iPhone „Iestatījumi” → tavs vārds → „Abonementi”.",
        "Google Play: Play veikals → profils → „Maksājumi un abonementi” → „Abonementi”.",
        "Tīmeklis: tīmekļa lietotnē „Iestatījumi” → „Abonements”.",
      ],
      after: ["Premium paliek aktīvs līdz apmaksātā perioda beigām; pēc tam konts pāriet uz bezmaksas plānu, un dati saglabājas. Konta dzēšana neatceļ veikala abonementu."],
    },
    {
      heading: "Tavas 14 dienu atteikuma tiesības (ES)",
      body: [
        "Ja esi patērētājs ES un pērc tīmeklī, vari atteikties no līguma 14 dienu laikā pēc pirkuma, nenorādot iemeslu.",
        "Premium ir digitāls pakalpojums, kas sākas uzreiz. Abonējot mēs lūdzam piekrist, ka tas sākas nekavējoties. Ja pēc tam atkāpies 14 dienu laikā, mēs atmaksājam cenu, atskaitot proporcionālu summu par jau izmantotajām dienām.",
        `Lai atteiktos, izmanto tīmekļa lietotnē „Iestatījumi” → „Abonements” vai raksti uz ${legal.email}.`,
      ],
    },
    {
      heading: "Atmaksa par pirkumiem lietotņu veikalos",
      body: [
        "Pirkumi App Store vai Google Play tiek atmaksāti saskaņā ar Apple vai Google noteikumiem, kas šiem pirkumiem ietver arī ES atteikuma tiesības. Atmaksu pieprasi caur veikalu; mēs paši nevaram atmaksāt veikala maksājumus.",
      ],
    },
    { heading: "Līdz 18 gadu vecumam", body: ["Ja tev vēl nav 18 gadu, pirms abonementa iegādes, lūdzu, pajautā vecākam vai aizbildnim."] },
    { heading: "Pārdevējs", body: [op, legal.email] },
  ],
};

const accountDeletion: LegalDoc = {
  title: "Konta dzēšana",
  description: `Kā dzēst savu ${N} kontu un kas notiek ar taviem datiem.`,
  intro: "Kontu vari dzēst jebkurā laikā — lietotnē vai ar e-pastu. Šajā lapā paskaidrots, kā to izdarīt un kas notiek pēc tam.",
  sections: [
    {
      heading: "Dzēšana lietotnē",
      list: [
        "Atver „Iestatījumi” un izvēlies „Konts”.",
        "Ja vēlies, vispirms izvēlies „Eksportēt datus”, lai lejupielādētu kopiju.",
        "Izvēlies „Dzēst kontu” un apstiprini. Tev var lūgt pieslēgties vēlreiz.",
      ],
      after: ["Tie paši soļi darbojas arī tīmekļa lietotnē."],
    },
    {
      heading: "Ja nevari pieslēgties",
      body: [`Raksti uz ${legal.email} no adreses, kas piesaistīta tavam kontam. Mēs pārbaudām pieprasījumu un dzēšam kontu viena mēneša laikā, parasti daudz ātrāk.`],
    },
    {
      heading: "Kas tiek dzēsts",
      body: [
        "Tavs profils, mājasdarbi, kontroldarbi, stundu saraksts, kalendāra notikumi, importi, piezīmes, atgādinājumi, kartītes, AI vēsture un ierīču pilnvaras. Pievienotie kalendāri tiek atvienoti, un to piekļuves pilnvaras dzēstas.",
      ],
    },
    { heading: "Kad", body: ["Nekavējoties no aktīvajām sistēmām; no šifrētajām rezerves kopijām — 30 dienu laikā, tām rotējot."] },
    {
      heading: "Ko mēs varam paturēt",
      body: ["Maksājumu un rēķinu ierakstus, ko prasa grāmatvedības likumi, un ierobežotus drošības žurnālus ļaunprātīgas izmantošanas novēršanai. Tie netiek izmantoti nekam citam."],
    },
    {
      heading: "Abonementi",
      body: ["Konta dzēšana neatceļ App Store vai Google Play norēķinus. Atcel abonementu arī veikala iestatījumos."],
    },
  ],
};

export const legalLv = { privacy, terms, cookies, subscriptionTerms, accountDeletion };
