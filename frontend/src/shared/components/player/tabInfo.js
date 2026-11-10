// Explicațiile din ferestrele „info” de pe fiecare tab: ce se poate face acolo.
export const FILES_INFO = {
  title: 'Cum funcționează fișierele încărcate',
  label: 'Informații despre fișiere',
  points: [
    'Aici ții toate fișierele pe care le poate rula playerul: clipuri MP4 și poze JPG sau PNG. Fiecare fișier stă într-un folder.',
    'Mai întâi creezi un folder (iconița de folder nou din stânga). Fără folder nu se poate încărca nimic.',
    '„Încarcă în «folder»” adaugă fișiere în folderul ales; poți alege mai multe deodată.',
    'Un fișier se mută în alt folder cu iconița de mutare de pe rândul lui.',
    'Doar un administrator creează, redenumește sau șterge foldere și redenumește sau șterge fișiere. Un folder se șterge doar dacă e gol.',
    'Dacă redenumești un fișier folosit în program, programul se actualizează singur.',
    'Dacă ștergi un fișier folosit în program, el dispare automat din clipurile implicite, din pozele de fundal și din petreceri (o petrecere rămasă fără fișiere se șterge) și programul se aplică pe player.',
    'Ce încarci aici alegi apoi în Clipuri implicite, Petreceri și Poză fundal.',
  ],
};

export const HOURS_INFO = {
  title: 'Cum funcționează programul de lucru',
  label: 'Informații despre programul de lucru',
  points: [
    'Bifezi zilele în care lucrezi și alegi pentru fiecare ora de deschidere și ora de închidere. O zi nebifată e închisă: playerul nu pornește singur în ea.',
    'În timpul programului rulează clipurile implicite; la închidere playerul se oprește.',
    'Dacă ora de închidere e mai mică decât cea de deschidere (de exemplu 22:00 – 06:00), programul zilei respective trece peste miezul nopții, în ziua următoare.',
    'În afara programului, butoanele Play, Pauză și Stop se folosesc doar manual și nu depind de program.',
    'Poze fundal: apar în timpul programului, când nu rulează niciun video implicit sau de petrecere, și după Stop. Poți adăuga mai multe: se schimbă între ele în ordine, în buclă, după secundele fiecăreia (gol = 10 secunde). O singură poză rămâne permanent.',
    'Modificările se aplică pe player după „Salvează și aplică”.',
  ],
};

export const DEFAULT_CLIPS_INFO = {
  title: 'Cum funcționează clipurile implicite',
  label: 'Informații despre clipurile implicite',
  points: [
    'Clipurile implicite rulează în timpul programului de lucru, când nu e o petrecere în desfășurare, în ordinea listei și în buclă.',
    'Pentru fiecare rând alegi fișierul din foldere. Clipurile rulează în zilele și orele din „Program de lucru”.',
    'Ordinea se schimbă trăgând de mânerul din stânga unui rând.',
    'La poze alegi câte minute stau pe ecran (gol = 10 secunde).',
    '„Pornește acum” rulează doar clipul respectiv, până la Stop, până începe automat o petrecere sau până la închiderea programului.',
    '„Rulează toate” pornește toate clipurile din listă, în ordine, în buclă, cu aceleași reguli de oprire.',
    'Dacă în timpul programului nu e niciun clip implicit, apare poza fundal.',
    'Modificările se aplică pe player după „Salvează și aplică”.',
  ],
};

export const PARTIES_INFO = {
  title: 'Cum funcționează petrecerile',
  label: 'Informații despre petreceri',
  points: [
    '„Adaugă petrecere” deschide o fereastră unde alegi ziua și fișierele; petrecerea se salvează apoi cu „Salvează și aplică”.',
    'O petrecere are doar dată, fără oră de început sau de sfârșit: nu pornește singură, ci doar din „Pornește acum” (după ce a fost salvată).',
    'Fișierele petrecerii rulează în ordinea de mai jos, în buclă, ca un clip implicit. Ordinea se schimbă trăgând de mânerul din stânga unui rând.',
    'La poze alegi câte minute stau pe ecran (gol = 10 secunde).',
    'Petrecerea pornită rulează până la Stop sau până la închiderea programului.',
    '„Rulează acum” pornește direct fișiere alese din foldere, fără să adauge o petrecere, cu același comportament.',
    'Petrecerile sunt grupate pe zile: alegi ziua cu săgețile sau din calendar.',
  ],
};
