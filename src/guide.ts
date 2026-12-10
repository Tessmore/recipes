// Kitchen guide shown above the recipe list. The cooking times, basics and tips are collected by hand
// from the recipes in /recipes; `slug` / `slugs` point to the recipe a row comes from.

export interface Nutrient {
    name: string;
    why: string;
    sources: string;
    slugs: string[];
}

export interface CookingTime {
    what: string;
    how: string;
    heat: string;
    time: string;
    slug: string;
}

export interface Tip {
    title: string;
    text: string;
    slug: string;
}

/** What the body needs after giving birth. The sources are limited to vegetarian food and fish. */
export const NUTRIENTS: Nutrient[] = [
    {
        name: "Eiwitten",
        why: "Bouwstenen om weefsel te herstellen en wonden te laten genezen",
        sources: "Vis, eieren, zuivel, peulvruchten, tofu en tempeh, noten, brood",
        slugs: ["smashed-cucumber-tempeh-noodle-salad", "miso-roasted-tofu-bowl", "romige-tomatenbonen-met-rucola"],
    },
    {
        name: "IJzer",
        why: "Nodig om nieuw bloed aan te maken na bloedverlies; bij borstvoeding heb je er extra van nodig",
        sources: "Vis, volkorenproducten, peulvruchten, noten, groene groenten",
        slugs: ["smashed-falafel-tacos", "traybake-met-zoete-aardappel-en-knapperige-halloumi", "one-pan-pasta-pesto"],
    },
    {
        name: "Vitamine C",
        why: "Zorgt dat je ijzer uit plantaardig eten beter opneemt",
        sources: "Paprika, kiwi, sinaasappel, broccoli, spruitjes, aardbeien",
        slugs: [
            "couscous-met-geroosterde-groenten",
            "volkorentacos-met-tofu-en-geroosterde-bloemkool",
            "couscous-met-feta-en-geroosterde-groenten",
        ],
    },
    {
        name: "Energie",
        why: "Herstellen en melk aanmaken kosten je lichaam extra energie",
        sources: "Extra volkorenbrood, vleesvervangers, zuivel, ongezouten noten",
        slugs: ["crispy-gnocchi-met-wortel-pompoensaus", "gevulde-pastaschelpen-met-spinazie-en-blauwe-kaas"],
    },
    {
        name: "Vocht",
        why: "Moedermelk is vooral vocht; genoeg drinken helpt ook tegen verstopping",
        sources: "Water, thee, melk",
        slugs: [],
    },
    {
        name: "Omega 3",
        why: "Draagt via de borstvoeding bij aan de hersenen en ogen van je kindje",
        sources: "Vette vis zoals zalm, haring, makreel, forel",
        slugs: ["romige-zalm-met-tomaat-en-bladspinazie"],
    },
    {
        name: "Vezels",
        why: "Houden de ontlasting zacht en brengen je darmen weer op gang",
        sources: "Groente, fruit, volkorenproducten, peulvruchten, noten",
        slugs: [
            "volkorentagliatelle-met-paddenstoelen-en-knoflook-kruidenolie",
            "couscous-met-geroosterde-groenten",
            "romige-tomatenbonen-met-rucola",
        ],
    },
];

export const OVEN_TIMES: CookingTime[] = [
    {
        what: "Zoete aardappel",
        how: "Blokjes van 2 cm",
        heat: "200–220 °C",
        time: "25–30 min",
        slug: "couscous-met-geroosterde-groenten",
    },
    {
        what: "Spruitjes",
        how: "Gehalveerd",
        heat: "220 °C",
        time: "15 min",
        slug: "couscous-met-geroosterde-groenten",
    },
    {
        what: "Pompoen",
        how: "Geschild, blokjes van 2 cm",
        heat: "200 °C",
        time: "25 min",
        slug: "couscous-met-feta-en-geroosterde-groenten",
    },
    {
        what: "Courgette",
        how: "Reepjes of stukken van 5 cm",
        heat: "200 °C",
        time: "25–30 min",
        slug: "couscous-met-feta-en-geroosterde-groenten",
    },
    {
        what: "Paprika",
        how: "Repen",
        heat: "200 °C",
        time: "25–30 min",
        slug: "salade-gegrilde-groenten-harissatomaatjes-burrata",
    },
    {
        what: "Groene asperges",
        how: "Heel, kontjes eraf",
        heat: "200 °C",
        time: "30 min",
        slug: "salade-gegrilde-groenten-harissatomaatjes-burrata",
    },
    {
        what: "Cherrytomaatjes",
        how: "Heel, in een schaaltje met olie",
        heat: "200 °C",
        time: "20 min",
        slug: "salade-gegrilde-groenten-harissatomaatjes-burrata",
    },
    {
        what: "Bloemkool",
        how: "Roosjes, in kruidenolie",
        heat: "200 °C",
        time: "30 min",
        slug: "volkorentacos-met-tofu-en-geroosterde-bloemkool",
    },
    {
        what: "Aubergine",
        how: "Stukken van 2 cm",
        heat: "200 °C",
        time: "30 min",
        slug: "traybake-met-zoete-aardappel-en-knapperige-halloumi",
    },
    {
        what: "Kikkererwten",
        how: "Afgespoeld en uitgelekt",
        heat: "200 °C",
        time: "30 min",
        slug: "traybake-met-zoete-aardappel-en-knapperige-halloumi",
    },
    {
        what: "Tofu",
        how: "Blokjes van 2 cm of gescheurd, gemarineerd",
        heat: "200 °C",
        time: "20–30 min",
        slug: "miso-roasted-tofu-bowl",
    },
    {
        what: "Halloumi",
        how: "Plakjes van ½ cm, bovenop de groenten",
        heat: "200 °C",
        time: "15 min",
        slug: "traybake-met-zoete-aardappel-en-knapperige-halloumi",
    },
    {
        what: "Libanees brood",
        how: "Stukjes, met olie en za’atar",
        heat: "200 °C",
        time: "8–10 min",
        slug: "salade-gegrilde-groenten-harissatomaatjes-burrata",
    },
];

export const PAN_TIMES: CookingTime[] = [
    {
        what: "Gnocchi (vers)",
        how: "Bakken in olie, eventueel met boter",
        heat: "Middelhoog",
        time: "12 min",
        slug: "crispy-gnocchisalade",
    },
    {
        what: "Champignons en oesterzwammen",
        how: "Eerst in een droge pan, daarna pas olie",
        heat: "Hoog",
        time: "8 min",
        slug: "volkorentagliatelle-met-paddenstoelen-en-knoflook-kruidenolie",
    },
    {
        what: "Witte asperges",
        how: "Geschild, in stukjes; honing de laatste minuten",
        heat: "Middelhoog",
        time: "10 min",
        slug: "parelcouscous-salade-witte-asperges",
    },
    {
        what: "Groene asperges",
        how: "In stukjes",
        heat: "Hoog",
        time: "2–3 min",
        slug: "volkorentagliatelle-met-paddenstoelen-en-knoflook-kruidenolie",
    },
    {
        what: "Broccoli",
        how: "Roosjes, laten schroeien in een hete pan",
        heat: "Hoog",
        time: "Tot gekleurd",
        slug: "miso-roasted-tofu-bowl",
    },
    {
        what: "Tempeh",
        how: "Blokjes in één laag, niet te vroeg keren",
        heat: "Middelhoog",
        time: "3–4 min per kant",
        slug: "smashed-cucumber-tempeh-noodle-salad",
    },
    {
        what: "Zalmfilet",
        how: "Kort aanbakken, daarna garen in de saus",
        heat: "Middelhoog",
        time: "2 min per kant + 3 min",
        slug: "romige-zalm-met-tomaat-en-bladspinazie",
    },
    {
        what: "Ui en knoflook",
        how: "Fruiten tot zacht",
        heat: "Middelhoog",
        time: "4 min",
        slug: "romige-tomatenbonen-met-rucola",
    },
    {
        what: "Tomatenpuree",
        how: "Meebakken tot hij donkerder wordt",
        heat: "Middelhoog",
        time: "3 min",
        slug: "romige-tomatenbonen-met-rucola",
    },
    {
        what: "Edamame en doperwten",
        how: "In kokosmelk, daarna grof prakken",
        heat: "Zacht koken",
        time: "3–4 min",
        slug: "miso-roasted-tofu-bowl",
    },
    {
        what: "Noten",
        how: "Roosteren in een droge pan",
        heat: "Middelhoog",
        time: "3 min",
        slug: "couscous-met-geroosterde-groenten",
    },
    {
        what: "Panko / paneermeel",
        how: "Roosteren in olie, blijven roeren",
        heat: "Middelhoog",
        time: "3 min",
        slug: "romige-tomatenbonen-met-rucola",
    },
];

export const BASICS: Tip[] = [
    {
        title: "Pasta met losse saus",
        text: "Kook de pasta apart en bewaar een kopje kookvocht. Schep de pasta door de saus en voeg kookvocht toe als het te droog is.",
        slug: "volkorentagliatelle-met-paddenstoelen-en-knoflook-kruidenolie",
    },
    {
        title: "Pasta in één pan",
        text: "Leg 250 g pasta met de groenten in een grote pan, giet er 400 ml bouillon bij en kook 10–15 min. met het deksel erop. Roer tot er een romige saus ontstaat.",
        slug: "one-pan-pasta-pesto",
    },
    {
        title: "Pasta uit de oven",
        text: "Kook pasta die nog de oven in gaat 2 à 3 min. korter dan op het pak staat en spoel hem koud af. Daarna 20 min. op 200 °C.",
        slug: "gevulde-pastaschelpen-met-spinazie-en-blauwe-kaas",
    },
    {
        title: "Couscous",
        text: "Breng 400 ml water met een bouillonblokje aan de kook, haal van het vuur, roer er 300 g couscous en wat olie door en laat 5 min. afgedekt staan. Roer los met een vork.",
        slug: "couscous-met-feta-en-geroosterde-groenten",
    },
    {
        title: "Rijst in de oven",
        text: "Gewassen rijst gaart in een afgedekte ovenschaal: 700 ml kokend vocht op 400 g rijst, ongeveer 1,5 uur op 200 °C.",
        slug: "ovenschotel-met-aubergine-en-rijst",
    },
    {
        title: "Groentesaus",
        text: "Kook groenten 15–20 min. zacht in een beetje bouillon en pureer ze met een scheutje room tot een gladde saus.",
        slug: "crispy-gnocchi-met-wortel-pompoensaus",
    },
];

export const TIPS: Tip[] = [
    {
        title: "Tofu krokant krijgen",
        text: "Dep tofu goed droog met een schone theedoek. Scheuren in plaats van snijden geeft meer krokante randjes.",
        slug: "volkorentacos-met-tofu-en-geroosterde-bloemkool",
    },
    {
        title: "Halverwege omscheppen",
        text: "Schep groenten op de bakplaat halverwege om, en voeg wat sneller gaar is (spruitjes, halloumi, olijven) later toe.",
        slug: "couscous-met-geroosterde-groenten",
    },
    {
        title: "Knoflook meeroosteren",
        text: "Rooster ongepelde tenen knoflook mee op de bakplaat en prak ze daarna door yoghurt voor een snelle saus.",
        slug: "traybake-met-zoete-aardappel-en-knapperige-halloumi",
    },
    {
        title: "Komkommer zouten",
        text: "Bestrooi komkommer met een snuf zout, laat 15 min. staan en giet het vocht af. Zo wordt je salade niet waterig.",
        slug: "smashed-cucumber-tempeh-noodle-salad",
    },
    {
        title: "Olie met smaak",
        text: "Bewaar de olie van zongedroogde tomaten en gebruik die om in te bakken of te marineren.",
        slug: "romige-zalm-met-tomaat-en-bladspinazie",
    },
    {
        title: "Iets krokants erbij",
        text: "Geroosterde noten, panko of crispies van oud brood maken een zacht gerecht af.",
        slug: "salade-gegrilde-groenten-harissatomaatjes-burrata",
    },
    {
        title: "Fris afmaken",
        text: "Citroen- of limoensap, citroenrasp en verse kruiden zoals munt, basilicum en koriander op het laatst toevoegen.",
        slug: "romige-tomatenbonen-met-rucola",
    },
    {
        title: "Restjes",
        text: "Een couscoussalade is de dag erna vaak nog lekkerder. Bewaar halloumi apart en bak hem opnieuw kort op.",
        slug: "zomerse-parelcouscous-salade-met-halloumi",
    },
];
