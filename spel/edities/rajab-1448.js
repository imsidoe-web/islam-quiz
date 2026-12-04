/* Special Edition: Rajab 1448. Eén pakketje per editie: naam, gebieden, stops, vragen en decor.
   Vraag: [vraag, [opties], nummer van het goede antwoord (0,1,2), "goed om te weten" (mag weg)] */
window.EDITIE = {
  id: "rajab-1448", naam: "Rajab", ar: "رَجَب", sub: "Speciale editie 1448",
  badge: "Rajab-badge",
  badgeBeeld: "edities/rajab-badge.webp",
  noot: "Rajab begint op 1 Rajab. Welke dag dat is, hangt af van de maan.",
  intro: { video: "edities/rajab-intro.mp4", beeld: "edities/rajab-intro.webp", titel: "Welkom in Rajab", tekst: "Tijd om te zaaien, in shaa Allah.", alt: "Een plantje groeit op een zandheuvel bij een oase, onder een gouden maan en ster, met waterdruppels en zachte glinsteringen." },
  gebieden: [
    { id: "beginner", naam: "Zaaien", niveau: "Beginner", beeld: "edities/rajab-zaaien.webp", beeldX: 4, beeldY: 636, beeldW: 174, stops: [
      { naam: "De maand leren kennen",
        stil: { titel: "Even stilstaan", tekst: "Rajab is de 7e maand en een van de vier heilige maanden. Ramadan komt dichterbij.", vraag: "Hoe sta ik er nu voor met Allah?", daad: "Neem vandaag 5 rustige minuten zonder telefoon." },
        v: [
        ["De hoeveelste islamitische maand is Rajab?", ["De 5e", "De 7e", "De 9e"], 1],
        ["Hoeveel heilige maanden zijn er?", ["4", "2", "6"], 0],
        ["Welke maand komt na Rajab?", ["Ramadan", "Shawwal", "Sha'ban"], 2],
        ["Voor welke maand bereiden we ons in Rajab voor?", ["Ramadan", "Safar", "Muharram"], 0],
        ["Welke reis herdenken veel moslims in Rajab?", ["De Hijrah", "De Afscheids-Hajj", "Isra en Mi'raj"], 2, "Over de precieze datum van Isra en Mi'raj verschillen de geleerden. Veel moslims herdenken deze reis op 27 Rajab."] ] },
      { naam: "Goed beginnen",
        stil: { titel: "Terug naar Allah", tekst: "Allah zegt: wanhoop niet aan Zijn barmhartigheid (39:53). Het is nooit te laat om opnieuw te beginnen.", vraag: "Welke fout blijf ik uitstellen om op te lossen?", daad: "Doe oprechte istighfar en neem je voor het niet te herhalen." },
        v: [
        ["Wat past goed bij het begin van Rajab?", ["Wachten tot Ramadan", "Oprechte tawbah", "Alleen feestvieren"], 1],
        ["Wat is istighfar?", ["Allah om vergeving vragen", "Aalmoes geven", "Vasten"], 0],
        ["Je hebt ruzie met iemand. Wat past bij deze maand?", ["Negeren", "Erover roddelen", "Het goedmaken"], 2],
        ["Welke goede gewoonte kun je nu opbouwen?", ["Laat opblijven", "Dagelijks Qur'an lezen", "Meer winkelen"], 1],
        ["Hoeveel dagelijkse gebeden zijn verplicht gesteld tijdens de Mi'raj?", ["3", "5", "7"], 1] ] } ] },
    { id: "gevorderd", naam: "Stilstaan", niveau: "Gevorderd", beeld: "edities/rajab-stilstaan.webp", beeldX: 2, beeldY: 618, beeldW: 178, stops: [
      { naam: "De heilige maand",
        stil: { titel: "Doe jezelf geen onrecht aan", tekst: "Dat zegt Allah over de heilige maanden (9:36). Let extra op je woorden en daden.", vraag: "Wie heb ik pijn gedaan, thuis, op het werk of online?", daad: "Bied je excuses aan of stuur een goed bericht." },
        v: [
        ["Wat betekent de naam Rajab ongeveer?", ["Eren", "Reizen", "Oogsten"], 0],
        ["In welke soera worden de vier heilige maanden genoemd?", ["Yasin", "At-Tawbah", "Al-Mulk"], 1],
        ["Wat zegt Allah in soera 9, vers 36 over de heilige maanden?", ["Reis daarin niet", "Vast ze allemaal", "Doe jezelf daarin geen onrecht aan"], 2],
        ["Welke heilige maand staat los van de andere drie?", ["Muharram", "Rajab", "Dhul-Hijjah"], 1],
        ["Waarheen ging de Profeet ﷺ tijdens de Isra?", ["Masjid Quba", "Madinah", "Masjid al-Aqsa"], 2] ] },
      { naam: "Voorbereiden",
        stil: { titel: "Zaaien", tekst: "Geleerden noemen Rajab de maand van het zaaien. Wat je nu klein begint, kan in Ramadan groeien.", vraag: "Welke goede gewoonte wil ik in Ramadan hebben?", daad: "Begin nu, bijvoorbeeld met een halve bladzijde Qur'an per dag. Heb je vasten in te halen? Plan de eerste dag." },
        v: [
        ["Geleerden noemen Rajab de maand van het...", ["Zaaien", "Water geven", "Oogsten"], 0, "Dit is een mooie beeldspraak van geleerden. Het is geen uitspraak van de Profeet ﷺ."],
        ["En Sha'ban is dan de maand van het...", ["Oogsten", "Water geven", "Rusten"], 1, "Het beeld gaat verder: Rajab is zaaien, Sha'ban water geven en Ramadan oogsten. Het is beeldspraak van geleerden."],
        ["Welke dua wordt vaak gelezen?", ["De reisdua", "De dua voor het eten", "Zegen ons in Rajab en Sha'ban en laat ons Ramadan bereiken"], 2, "Deze dua komt uit een overlevering met een zwakke keten. Veel moslims lezen hem wel als smeekbede."],
        ["Je moet nog vasten inhalen. Wat is verstandig?", ["Nu beginnen", "Uitstellen", "Vergeten"], 0],
        ["Is vrijwillig vasten in Rajab verplicht?", ["Ja, de hele maand", "Nee", "Alleen op vrijdag"], 1, "Vasten in Rajab is vrijwillig. Heb je nog verplichte dagen in te halen? Daar kun je mee beginnen."] ] } ] },
    { id: "ervaren", naam: "Verdiepen", niveau: "Ervaren", beeld: "edities/rajab-verdiepen.webp", beeldX: 2, beeldY: 612, beeldW: 176, stops: [
      { naam: "Overleveringen",
        stil: { titel: "Sha'ban niet vergeten", tekst: "De Profeet ﷺ vertelde dat mensen Sha'ban, tussen Rajab en Ramadan, vaak vergeten, en dat de daden dan naar Allah worden opgeheven (an-Nasa'i).", vraag: "Met welke daden wil ik die maand ingaan?", daad: "Kies één vrijwillige daad die je tot Ramadan volhoudt." },
        v: [
        ["Welke bijnaam heeft Rajab, omdat er geen wapengekletter klonk?", ["Al-Amin", "Al-Asamm", "An-Nur"], 1],
        ["Hoe noemde de Profeet ﷺ deze maand in een hadith in Bukhari?", ["Rajab van Mudar", "Rajab van Quraysh", "Rajab van Aws"], 0],
        ["Tussen welke maanden plaatst die hadith Rajab?", ["Safar en Muharram", "Sha'ban en Ramadan", "Jumada en Sha'ban"], 2],
        ["De Profeet ﷺ noemde Sha'ban een maand die mensen vergeten, tussen...", ["Muharram en Safar", "Rajab en Ramadan", "Ramadan en Shawwal"], 1],
        ["Wie vroeg hem waarom hij zoveel vastte in Sha'ban?", ["Bilal (r.a.)", "Anas (r.a.)", "Usamah ibn Zayd (r.a.)"], 2] ] },
      { naam: "Qur'an en nachtreis",
        stil: { titel: "Mijn Salah", tekst: "Tijdens de Mi'raj werd de Salah verplicht gesteld. Het is jouw moment met Allah.", vraag: "Welke Salah schiet er bij mij het snelst bij in?", daad: "Bid die Salah vandaag op tijd en met rust." },
        v: [
        ["Wat deden sommige Arabieren met de heilige maanden, wat in soera 9, vers 37 wordt afgekeurd?", ["Verschuiven", "Vasten", "Tellen"], 0],
        ["Welke soera begint met de nachtreis?", ["Al-Isra", "Al-Kahf", "Maryam"], 0],
        ["In welke soera wordt Sidrat al-Muntaha genoemd?", ["Al-Qamar", "An-Najm", "Ar-Rahman"], 1],
        ["Hoeveel gebeden waren het eerst, vóór de vermindering?", ["10", "25", "50"], 2],
        ["Welke profeet raadde aan om vermindering te vragen?", ["Musa (a.s.)", "Isa (a.s.)", "Ibrahim (a.s.)"], 0] ] } ] }
  ],
  /* extra vragen die alleen in de Quiz van de Dag meedoen */
  extra: [
    ["Wat is een belangrijke betekenis van een heilige maand?", ["Dat je niet mag werken", "Dat onrecht extra zwaar weegt", "Dat je de hele maand moet vasten"], 1],
    ["Hoe noemt de Qur'an het eigenmachtig verschuiven van de heilige maanden?", ["An-Nasi'", "Al-Qiblah", "Al-I'tikaf"], 0]
  ]
};
