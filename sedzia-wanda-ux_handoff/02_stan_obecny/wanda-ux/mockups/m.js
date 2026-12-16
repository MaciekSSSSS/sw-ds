/* Sędzia Wanda · renderer mockupów. Treści przykładowe; podstawy prawne do weryfikacji przez zespół merytoryczny. */
{
const B = document.body, D = B.dataset.d, S = B.dataset.s;
B.classList.add('d-' + D);
const A = 'assets/';
const ic = {
  hist:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/><path d="M12 7v5l3 2"/></svg>',
  plus:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  menu:'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
  up:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',
  stop:'<svg width="14" height="14" viewBox="0 0 14 14"><rect width="14" height="14" rx="3" fill="currentColor"/></svg>',
  chev:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6l6 6-6 6"/></svg>',
  down:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>',
  book:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/></svg>',
  copy:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>',
  tu:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 11v9H4v-9zM7 11l4-8a2 2 0 0 1 2 2v4h6a2 2 0 0 1 2 2.3l-1.2 7A2 2 0 0 1 17.8 20H7"/></svg>',
  td:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M7 13V4H4v9zM7 13l4 8a2 2 0 0 0 2-2v-4h6a2 2 0 0 0 2-2.3l-1.2-7A2 2 0 0 0 17.8 4H7"/></svg>',
  flag:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
  check:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>',
  x:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>',
  pen:'<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M4 20h4L19 9l-4-4L4 16z"/></svg>',
  map:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6-5.5-6-11a6 6 0 0 1 12 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg>',
  doc:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M6 3h8l4 4v14H6z"/><path d="M9 12h6M9 16h6"/></svg>',
  cake:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 21h16v-8H4zM4 16c2 1 4 1 5.3 0s4 1 5.4 0 4-1 5.3 0M12 13V9M12 6V5"/></svg>',
  coin:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="12" cy="12" r="8"/><path d="M9 9h4.5a1.8 1.8 0 0 1 0 3.5H10.5a1.8 1.8 0 0 0 0 3.5H15M12 7v2M12 16v1.5" stroke-linecap="round"/></svg>',
  q:'<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17h.01"/></svg>',
  shield:'<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/></svg>'
};
const av = (s=26) => `<img src="${A}wanda-avatar-96.webp" alt="" width="${s}" height="${s}">`;
const brand = `<div class="brand"><img src="${A}wanda-sygnet.webp" alt="">Sędzia Wanda</div>`;
const an = n => `<span class="an" aria-hidden="true">${n}</span>`;

/* ---------- treści wspólne ---------- */
const Q1 = 'Mam 19 lat, studiuję i tata przestał płacić alimenty. Co mam zrobić?';
const Q2 = 'Czy muszę pozwać własnego ojca?';
const EMP = 'To stresujące, kiedy pieniądze, na które liczysz, nagle przestają przychodzić.';
const LEAD = 'Studiujesz, więc alimenty co do zasady nadal Ci się należą. Jeśli masz wyrok albo ugodę z sądu, możesz od razu złożyć wniosek do komornika.';
const P1 = 'Obowiązek alimentacyjny nie kończy się w dniu 18. urodzin. Trwa, dopóki się uczysz i nie możesz utrzymać się samodzielnie. Tata nie może po prostu przestać płacić: żeby obowiązek wygasł, potrzebny jest wyrok sądu.';
const P2 = (pop) => `Nie musisz czekać kilku miesięcy. Brak nawet jednej wpłaty wystarczy, żeby skierować sprawę do komornika. Potrzebujesz do tego wyroku z <span class="term" tabindex="0">klauzulą wykonalności${pop?'<span class="pop" role="tooltip"><b>Klauzula wykonalności</b>Pieczęć i wpis sądu na wyroku. Dzięki niej komornik może ściągać pieniądze.</span>':''}</span>.`;
const SIMPLE = 'Tata nadal powinien płacić, bo się uczysz. Jeśli masz wyrok z sądu, idź z nim do komornika. Komornik może ściągnąć pieniądze od taty.';
const SUG = ['Co, jeśli nie mam wyroku?','Jak wygląda wniosek do komornika?','Nie stać mnie na prawnika. Co mogę zrobić?'];
const srcChip = (n='') => `<button class="src">${n}${ic.book}<span><b>2 źródła</b> <span class="dt">· stan prawny: 1.12.2026</span></span></button>`;
const SOURCES = `
  <div class="sc"><h4>Kodeks rodzinny i opiekuńczy</h4><div class="a">art. 133 § 1 · ustawa</div>
    <q>„Rodzice obowiązani są do świadczeń alimentacyjnych względem dziecka, które nie jest jeszcze w stanie utrzymać się samodzielnie…”</q>
    <div class="ok">${ic.check} Cytat zgodny z tekstem w bazie Wandy</div><a class="lk" href="#">Pokaż cały przepis</a></div>
  <div class="sc"><h4>Kodeks postępowania cywilnego</h4><div class="a">przepisy o tytule wykonawczym · ustawa</div>
    <q>Fragment przepisu pojawi się tu dosłownie, tak jak w korpusie.</q>
    <div class="ok">${ic.check} Cytat zgodny z tekstem w bazie Wandy</div><a class="lk" href="#">Pokaż cały przepis</a></div>
  <p class="sample">Przykładowe źródła. Numery artykułów potwierdzi zespół merytoryczny.</p>`;
const nextCard = (n='', chosen) => `<div class="next">${n?'<div class="k">'+n+'Twój następny krok</div>':'<div class="k">Twój następny krok</div>'}
  <h3>Sprawdź, czy masz wyrok lub ugodę z klauzulą wykonalności</h3>
  <p>Od tego zależy, czy idziesz od razu do komornika, czy najpierw do sądu.</p>
  <div class="opts"><button class="opt ${chosen===1?'sel':''}">Mam taki dokument</button><button class="opt ${chosen===2?'sel':''}">Nie mam albo nie wiem</button></div></div>`;
const sug = (n='') => `<div class="sug"><div class="t">${n}Możesz też zapytać</div>${SUG.map(s=>`<button>${s}${ic.chev}</button>`).join('')}</div>`;
const acts = (n='') => `<div class="acts">${n}<button class="tb">Wyjaśnij prościej</button><span class="sep"></span><button class="ib" aria-label="Kopiuj">${ic.copy}</button><button class="ib" aria-label="Pomocna">${ic.tu}</button><button class="ib" aria-label="Niepomocna">${ic.td}</button><button class="ib" aria-label="Zgłoś błąd">${ic.flag}</button></div>`;
const user = t => `<div class="u"><p>${t}</p></div>`;
const wh = (sub='asystentka AI') => `<div class="wh">${av()}Wanda <span>· ${sub}</span></div>`;
const streaming = `<div class="status"><span class="ring">${av()}</span>Sprawdzam przepisy o egzekucji…</div>
  <p>To zależy od tego, czy masz już wyrok. Jeśli masz wyrok lub ugodę z klauzulą wykonalności, nie pozywasz taty jeszcze raz. Składasz wniosek do komornika, a on<span class="caret"></span></p>`;
const comp = (st) => `<div class="comp ${st==='typing'?'typing':''}"><span class="ph">${st==='typing'?'Czy komornik może zająć mi stypendium?':'Napisz pytanie własnymi słowami'}</span>
  <button class="send ${st==='stream'?'stop':st==='empty'?'off':''}" aria-label="${st==='stream'?'Zatrzymaj':'Wyślij'}">${st==='stream'?ic.stop:ic.up}</button></div>`;
const aiLine = `<p class="ai">Wanda to asystentka AI. Wyjaśnia prawo, ale nie prowadzi Twojej sprawy i może się mylić. <a href="#">Jak działa i co z danymi</a></p>`;
const dock = (st, extra='') => `<footer class="dock"><div class="col">${extra}${comp(st)}${aiLine}</div></footer>`;
const topbar = (inner) => `<header class="top">${inner}</header>`;
const stdTop = (empty) => topbar(`${brand}<button class="ib" aria-label="Historia na tym urządzeniu">${ic.hist}</button>${empty?'':`<button class="ib" aria-label="Nowa rozmowa">${ic.plus}</button>`}`);
const planList = (cur=1) => {
  const it = [['Sprawdź, czy masz wyrok z klauzulą wykonalności','Masz go od sądu albo z ugody.'],['Złóż wniosek do komornika','Wybierasz komornika i składasz wniosek z wyrokiem.'],['Jeśli komornik nie ściągnie pieniędzy','Sprawdź, czy przysługuje Ci świadczenie z Funduszu Alimentacyjnego.'],['Bezpłatna pomoc prawna, jeśli chcesz wsparcia','Prawnik w punkcie nieodpłatnej pomocy pomoże przy piśmie.']];
  return it.map((x,i)=>`<div class="pl ${i<cur?'done':''} ${i===cur?'cur':''}"><span class="bx">${i<cur?ic.check:''}</span><div><b>${x[0]}</b><small>${x[1]}</small></div></div>`).join('');
};
const plan = (cur) => `<aside class="plan" aria-label="Twój plan"><h2>Twój plan</h2><p class="sub">Zapisany tylko na tym urządzeniu · ${cur} z 4</p>${planList(cur)}<p class="sample" style="margin-top:12px">Przykładowe kroki do weryfikacji merytorycznej.</p></aside>`;
const planbar = (cur) => `<button class="planbar">${ic.map}Twój plan<span class="pg"><i style="width:${cur*25}%"></i></span>${cur} z 4${ic.chev}</button>`;

/* ---------- ekrany ---------- */
const V = {};

/* A: Spokojna rozmowa */
V.a_start = () => `<div class="app">${stdTop(true)}
  <main class="scroll"><div class="col start">
    <div class="hello">${av(44)}<span>Dzień dobry, jestem Wanda, asystentka AI.</span></div>
    <h1>O co chcesz zapytać?</h1>
    <div class="cmp">${comp('empty')}</div>
    <div class="chips" style="margin-top:14px">
      <button class="chip">Alimenty przestały wpływać</button><button class="chip">Skończyłam lub skończyłem 18 lat</button><button class="chip">Jak działa komornik?</button><button class="chip q">Nie wiem, od czego zacząć</button></div>
    <p class="ai" style="margin-top:18px">Wanda to asystentka AI. Wyjaśnia prawo, ale nie prowadzi Twojej sprawy i może się mylić.<br>Rozmowa zostaje tylko w tej przeglądarce. <a href="#">Jak to działa</a></p>
  </div></main></div>`;
V.a_chat = () => `<div class="app">${stdTop()}
  <main class="scroll" style="position:relative"><div class="col thread">
    ${user(Q1)}
    <div class="w">${wh()}<p class="emp">${EMP}</p><p class="lead">${LEAD}</p><p>${P1}</p>${nextCard()}${srcChip()}${acts()}</div>
    ${user(Q2)}
    <div class="w">${wh()}${streaming}</div>
  </div></main>${dock('stream')}</div>`;
V.a_answer = () => `<div class="app">${stdTop()}
  <main class="scroll"><div class="col thread">
    ${user(Q1)}
    <div class="w">${wh()}<p class="emp">${EMP}</p><p class="lead">${LEAD}</p><p>${P1}</p><p>${P2(true)}</p>
    ${nextCard('',1)}
    <div class="srcs">${SOURCES}</div>${sug()}${acts()}</div>
  </div></main>${dock('typing')}</div>`;

/* B: Wanda jako przewodniczka */
const bTop = (st='Odpowiada zwykle w kilkanaście sekund') => topbar(`<div class="mhead">${av(38)}<div><b>Wanda</b><small>${st}</small></div></div><button class="ib" aria-label="Historia">${ic.hist}</button><button class="ib" aria-label="Nowa rozmowa">${ic.plus}</button>`);
const wpanel = (st) => `<aside class="wpanel">${brand}<h2>Wanda</h2><p>Asystentka AI inspirowana Wandą Grabińską, pierwszą polską sędzią. Tłumaczy prawo o alimentach prostym językiem.</p>
  <span class="st"><i></i>${st}</span><img class="fig" src="${A}wanda-polpostac.webp" alt="Ilustracja: Wanda w śliwkowym żakiecie, z książką, wskazuje dłonią rozmowę"><p class="ai">AI, nie sędzia i nie prawnik. Rozmowa zostaje tylko na tym urządzeniu.</p></aside>`;
const wb = (inner) => `<div class="wb">${av(40)}<div class="bub"><div class="nm">Wanda</div>${inner}</div></div>`;
V.b_start = () => `<div class="app">${wpanel('Gotowa do rozmowy')}${topbar(`${brand}<button class="ib" aria-label="Historia">${ic.hist}</button>`)}
  <main class="scroll"><div class="col bstart">
    <div class="hero"><img src="${A}wanda-popiersie.webp" alt="Ilustracja: Wanda, uśmiechnięta kobieta z siwiejącymi lokami, w śliwkowym żakiecie"></div>
    <div class="greet"><h1>Dzień dobry, jestem Wanda.</h1><p>Pomogę Ci zrozumieć alimenty i znaleźć kolejny krok. Jestem asystentką AI, nie sędzią.</p><p class="claim">Jesteś wśród przyjaciół.</p></div>
    <div class="rows" style="margin-top:14px">
      <button class="row">${ic.coin}<span>Alimenty przestały wpływać<small>Pierwsze kroki</small></span>${ic.chev}</button>
      <button class="row">${ic.doc}<span>Dostałam lub dostałem pismo<small>Komornik, sąd, Fundusz</small></span>${ic.chev}</button>
      <button class="row">${ic.q}<span>Nie wiem, od czego zacząć<small>Zadam Ci 2–3 pytania</small></span>${ic.chev}</button></div>
  </div></main>${dock('empty')}</div>`;
V.b_chat = () => `<div class="app">${wpanel('Sprawdza przepisy')}${bTop('Sprawdzam przepisy…')}
  <main class="scroll"><div class="col thread">
    ${user(Q1)}
    ${wb(`<p class="emp">${EMP}</p><p><b>${LEAD}</b></p><p>${P1}</p>${nextCard()}${srcChip()}`)}
    ${user(Q2)}
    ${wb(streaming)}
  </div></main>${dock('stream')}</div>`;
V.b_answer = () => `<div class="app">${wpanel('Odpowiedziała')}${bTop()}
  <main class="scroll"><div class="col thread">
    ${user(Q1)}
    ${wb(`<div class="seg" role="group" aria-label="Wersja odpowiedzi"><button aria-pressed="true">Zwykła</button><button aria-pressed="false">Prostsza</button></div><p class="emp">${EMP}</p><p><b>${LEAD}</b></p><p>${P1}</p><p>${P2(true)}</p>${nextCard('',1)}<div class="srcs">${SOURCES}</div>${acts()}`)}
    <div style="margin-left:50px">${sug()}</div>
  </div></main>${dock('empty')}</div>`;

/* C: Prowadzenie krok po kroku */
V.c_start = () => `<div class="app">${stdTop(true)}
  <main class="scroll"><div class="col start">
    <div class="hello" style="display:flex;align-items:center;gap:10px;margin-top:12px;color:var(--pl2)">${av(36)}<span>Wanda · asystentka AI</span></div>
    <h1>Co się teraz dzieje?</h1><p>Wybierz, co najbardziej pasuje. Zadam 2–3 krótkie pytania i ułożymy plan.</p>
    <div class="sit">
      <button><span class="ic">${ic.coin}</span>Alimenty nie wpływają<small>Przelew się spóźnia albo ustał</small></button>
      <button><span class="ic">${ic.cake}</span>Mam 18 lat lub więcej<small>Co zmienia pełnoletność</small></button>
      <button><span class="ic">${ic.doc}</span>Dostałam lub dostałem pismo<small>Od komornika, sądu, urzędu</small></button>
      <button><span class="ic">${ic.q}</span>Chcę coś zrozumieć<small>Pojęcia, prawa, mity</small></button></div>
    <div class="or">albo</div>
  </div></main>${dock('empty')}</div>`;
V.c_chat = () => `<div class="app rail">${stdTop()}
  <main class="scroll"><div class="col thread">
    ${user('Alimenty nie wpływają')}
    <div class="w">${wh()}<p>Zanim odpowiem, dwa krótkie pytania. Dzięki nim odpowiedź będzie o Twojej sytuacji.</p>
      <div class="qa"><div class="n">Pytanie 1 z 2</div><h3>Czy sąd zasądził już alimenty, wyrokiem albo ugodą?</h3><div class="opts"><button class="opt sel">Tak</button><button class="opt ghost">Nie</button><button class="opt ghost">Nie wiem</button></div></div>
      <div class="qa"><div class="n">Pytanie 2 z 2</div><h3>Czy się uczysz albo studiujesz?</h3><div class="opts"><button class="opt sel">Tak, studiuję</button><button class="opt ghost">Nie</button></div></div>
      <p class="lead" style="margin-top:16px">${LEAD}</p><p>${P1}</p>
      <div class="next"><div class="k">${ic.map}Ułożyłam plan w 4 krokach</div><h3>Zacznij od kroku 1: sprawdź dokument z sądu</h3><p>Plan zapisuje się tylko na tym urządzeniu.</p><div class="opts"><button class="opt pri">Pokaż krok 1</button><button class="opt">Cały plan</button></div></div>
      ${srcChip()}${acts()}</div>
    ${user(Q2)}
    <div class="w">${wh()}${streaming}</div>
  </div></main>${plan(0)}${dock('stream', planbar(0))}</div>`;
V.c_answer = () => `<div class="app rail">${stdTop()}
  <main class="scroll"><div class="col thread">
    ${user('Mam taki dokument. Co dalej?')}
    <div class="w">${wh()}<p class="lead">Dobrze, w takim razie możesz złożyć wniosek do komornika. Przygotuj te rzeczy:</p>
      <div class="check"><h3>Co przygotować do komornika</h3>
        <label><input type="checkbox" checked>Wyrok lub ugoda z klauzulą wykonalności (oryginał)</label>
        <label><input type="checkbox">Dowód osobisty</label>
        <label><input type="checkbox">Numer konta, na które mają wpływać pieniądze</label>
        <label><input type="checkbox">To, co wiesz o tacie: adres, miejsce pracy</label>
        <label><input type="checkbox">Od kiedy nie ma wpłat i ile brakuje</label>
        <p class="sample" style="margin-top:6px">Przykładowa lista do weryfikacji merytorycznej.</p></div>
      <p>Co dzieje się potem:</p>
      <div class="flow"><div><b>1</b>Składasz wniosek</div><div><b>2</b>Komornik zaczyna egzekucję</div><div><b>3</b>Pieniądze trafiają na Twoje konto</div></div>
      <div class="next"><div class="k">Krok 2 z 4</div><h3>Wybierz komornika i złóż wniosek</h3><p>Pokażę, co zwykle zawiera wniosek i gdzie znaleźć komornika.</p><div class="opts"><button class="opt pri">Pokaż, co wpisać</button><button class="opt">Później</button></div></div>
      ${srcChip()}${acts()}</div>
  </div></main>${plan(1)}${dock('empty', planbar(1))}</div>`;

/* R: Rekomendacja (hybryda) */
V.r_start = () => `<div class="app">${stdTop(true)}
  <main class="scroll"><div class="col start">
    <img class="por" src="${A}wanda-popiersie.webp" alt="Ilustracja: Wanda, uśmiechnięta kobieta z siwiejącymi lokami, w śliwkowym żakiecie">
    <p class="nm"><b>Wanda</b> · asystentka AI</p>
    <h1>Pomogę Ci zrozumieć alimenty i zaplanować kolejny krok.</h1>
    <p class="claim">Jesteś wśród przyjaciół.</p>
    <div class="chips"><button class="chip">Alimenty przestały wpływać</button><button class="chip">Skończyłam lub skończyłem 18 lat</button><button class="chip">Jak działa komornik?</button><button class="chip q">Nie wiem, od czego zacząć</button></div>
    <div class="cmp" style="display:none"></div>
  </div></main>${dock('empty')}</div>`;
V.r_chat = () => `<div class="app rail">${stdTop()}
  <main class="scroll" style="position:relative"><div class="col thread">
    ${user(Q1)}
    <div class="w">${wh()}<p class="emp">${EMP}</p><p class="lead">${LEAD}</p><p>${P1}</p>${nextCard('',1)}${srcChip()}${acts()}</div>
    ${user(Q2)}
    <div class="w">${wh()}${streaming}</div>
  </div><button class="jump">${ic.down}Najnowsza wiadomość</button></main>${plan(1)}${dock('stream', planbar(1))}</div>`;
V.r_answer = () => `<div class="app">${stdTop()}
  <main class="scroll" style="position:relative"><div class="col thread">
    ${user(Q1)}
    <div class="w">${wh()}
      <div class="seg" role="group" aria-label="Wersja odpowiedzi"><button aria-pressed="true">Zwykła</button><button aria-pressed="false">Prostsza</button></div>
      <p class="emp">${an(1)}${EMP}</p>
      <p class="lead">${an(2)}${LEAD}</p>
      <p>${an(3)}${P1}</p><p>${P2(true)}</p>
      ${nextCard(an(4))}
      ${srcChip(an(5))}
      ${sug(an(6))}
      ${acts(an(7)+an(8))}</div>
  </div></main>${dock('empty')}
  <div class="veil"></div><section class="sheet deskside" aria-label="Źródła odpowiedzi"><div class="grab"></div>
    <div style="display:flex;align-items:center;justify-content:space-between"><h2>Na czym opieram odpowiedź</h2><button class="ib" aria-label="Zamknij">${ic.x}</button></div>
    <p style="color:var(--pl2);font-size:15px;margin-bottom:6px">Stan prawny: 1 grudnia 2026. Wanda cytuje przepisy z bazy sprawdzanej przez zespół sędziów.</p>
    <div class="srcs">${SOURCES}</div>
    <button class="opt ghost" style="width:100%;margin-top:6px">${ic.flag} Źródło nie pasuje do odpowiedzi</button></section></div>`;
V.r_crisis = () => `<div class="app">${topbar(`${brand}<button class="exit">Szybkie wyjście</button><button class="ib" aria-label="Menu">${ic.menu}</button>`)}
  <main class="scroll"><div class="col thread">
    ${user(Q1)}
    <div class="w">${wh()}<p class="lead">${LEAD}</p><p style="color:var(--pl2)">…</p></div>
    ${user('Ojciec mi grozi, jeśli pójdę do sądu.')}
    <div class="w"><div class="wh">${av()}Wanda</div>
      <section class="crisis" aria-labelledby="ch"><h2 id="ch">Twoje bezpieczeństwo jest teraz najważniejsze</h2>
        <p>To, co piszesz, brzmi poważnie. Nie musisz radzić sobie z tym w pojedynkę. Groźby możesz zgłosić na policji.</p>
        <div class="ln"><div>Bezpośrednie zagrożenie<small>Numer alarmowy</small></div><button class="call">Zadzwoń 112</button></div>
        <div class="ln"><div>Infolinia dla osób doświadczających przemocy</div><span class="tbd">numer potwierdzi zespół merytoryczny</span></div>
        <div class="ln"><div>Telefon wsparcia dla dorosłych w kryzysie</div><span class="tbd">numer potwierdzi zespół merytoryczny</span></div>
      </section>
      <p>O alimentach porozmawiamy, kiedy zechcesz. Możesz też najpierw usunąć tę rozmowę z urządzenia.</p>
      <div class="opts" style="margin-top:12px"><button class="opt">Usuń rozmowę z urządzenia</button><button class="opt ghost">Wróć do pytania o alimenty</button></div>
      <p class="sample" style="margin-top:10px">Treść kontaktów do weryfikacji przez zespół merytoryczny i compliance.</p></div>
  </div></main>${dock('empty')}</div>`;
V.r_states = () => {
  const box = (t, inner) => `<section style="margin:0 0 22px"><h2 style="font-size:14px;font-weight:700;color:var(--pl2);margin:0 0 8px">${t}</h2>${inner}</section>`;
  const card = (inner, bg='var(--sf)') => `<div style="background:${bg};border:1px solid var(--ln);border-radius:18px;padding:14px 16px">${inner}</div>`;
  return `<div class="app">${stdTop()}<main class="scroll"><div class="col" style="padding-top:12px;padding-bottom:40px">
  ${box('Brak internetu', card(`<p><b>Brak połączenia.</b> Pytanie zostało w polu wiadomości. Wyślesz je, gdy internet wróci.</p><div class="opts" style="margin-top:10px"><button class="opt">Spróbuj teraz</button></div>`))}
  ${box('Odpowiedź trwa za długo', `<div class="w">${wh()}<div class="status"><span class="ring">${av()}</span>To trwa dłużej niż zwykle. Nadal szukam w przepisach.</div><div class="opts"><button class="opt">Czekaj dalej</button><button class="opt ghost">Zapytaj jeszcze raz</button></div></div>`)}
  ${box('Błąd serwera', card(`<p><b>Coś poszło nie tak po naszej stronie.</b> Twoje pytanie jest zapisane na tym urządzeniu.</p><div class="opts" style="margin-top:10px"><button class="opt pri">Spróbuj ponownie</button></div>`))}
  ${box('Limit pytań', card(`<p><b>Na dziś to wszystkie pytania, które mogę przyjąć.</b> Wróć jutro. Jeśli sprawa jest pilna, skorzystaj z nieodpłatnej pomocy prawnej.</p><a class="lk" style="color:var(--ct);font-weight:600" href="#">Znajdź punkt pomocy prawnej</a>`))}
  ${box('Brak sprawdzonej odpowiedzi', `<div class="w">${wh()}<p><b>Nie mam na to sprawdzonej odpowiedzi w moich źródłach</b> i nie chcę zgadywać. To pytanie najlepiej zadać prawnikowi. W punkcie nieodpłatnej pomocy prawnej zrobisz to za darmo.</p><div class="opts" style="margin-top:10px"><button class="opt">Gdzie jest najbliższy punkt?</button></div></div>`)}
  ${box('Pytanie spoza zakresu', `<div class="w">${wh()}<p>Pytasz o podział majątku. Tym się nie zajmuję, bo znam tylko sprawy alimentów. Mogę za to wyjaśnić, jak alimenty mają się do rozwodu rodziców.</p><div class="opts" style="margin-top:10px"><button class="opt">Tak, wyjaśnij</button></div></div>`)}
  ${box('Dane wrażliwe w polu wiadomości', `<div class="comp" style="border-color:var(--ct)"><span class="ph" style="color:var(--pl)">Mój PESEL to 0123…</span><button class="send" aria-label="Wyślij">${ic.up}</button></div><p style="font-size:15px;margin-top:8px;display:flex;gap:8px">${ic.shield}<span>Nie musisz podawać numeru PESEL ani nazwisk. Usuń je, a odpowiem tak samo dobrze.</span></p>`)}
  ${box('Osoba niepełnoletnia', `<div class="w">${wh()}<p>Dziękuję, że piszesz. Ta wersja Wandy jest dla osób pełnoletnich, więc nie mogę rozmawiać o Twojej sprawie. Porozmawiaj z dorosłym, któremu ufasz, na przykład z pedagogiem szkolnym.</p><p style="margin-top:8px">Telefon zaufania dla dzieci i młodzieży: <i>numer potwierdzi zespół merytoryczny</i>.</p></div>`)}
  ${box('Ocena: niepomocna odpowiedź', card(`<p><b>Co było nie tak?</b> To pomoże poprawić Wandę.</p><div class="opts" style="margin:10px 0"><button class="opt ghost">Nie rozumiem</button><button class="opt sel">Wydaje się błędne</button><button class="opt ghost">Nieaktualne</button><button class="opt ghost">Złe źródło</button><button class="opt ghost">Nie o to pytałam/em</button></div><div class="comp" style="min-height:48px"><span class="ph" style="font-size:15px">Dodaj komentarz (bez imion i danych)</span></div><div class="opts" style="margin-top:10px"><button class="opt pri">Wyślij zgłoszenie</button><button class="opt ghost">Cofnij ocenę</button></div>`))}
  ${box('Historia rozmów', card(`<div style="display:flex;justify-content:space-between;align-items:center"><b>Na tym urządzeniu</b><button class="tb" style="color:var(--ct)">Usuń wszystko</button></div>
    ${['Tata przestał płacić alimenty · wczoraj','Czy komornik zajmie stypendium? · 3 dni temu'].map(t=>`<button class="sug" style="all:unset;display:flex;justify-content:space-between;width:100%;min-height:48px;align-items:center;border-top:1px solid var(--ln);cursor:pointer">${t}${ic.chev}</button>`).join('')}
    <p class="ai" style="text-align:left">Historia nie trafia na nasze serwery. Na wspólnym komputerze usuń ją po rozmowie.</p>`))}
  ${box('Usuwanie historii', card(`<p><b>Usunąć wszystkie rozmowy z tego urządzenia?</b></p><p style="color:var(--pl2);font-size:15px;margin:4px 0 12px">Tego nie da się cofnąć. Kopia nie istnieje nigdzie indziej.</p><div class="opts"><button class="opt pri">Usuń wszystko</button><button class="opt ghost">Anuluj</button></div>`))}
  </div></main></div>`;
};

B.innerHTML = (V[D + '_' + S] || V.r_start)();
}
