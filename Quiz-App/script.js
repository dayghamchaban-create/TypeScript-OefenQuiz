document.addEventListener("DOMContentLoaded", () => {

    
const questions = [
  { question: "Wat is een algoritme?", options: ["Een programmeertaal", "Een reeks instructies om een probleem op te lossen", "Een variabele", "Een foutmelding"], answer: 1 }, 
  { question: "Welk TypeScript datatype gebruik je voor `let leeftijd = 25;`?", options: ["string", "number", "boolean", "any"], answer: 1 },
  { question: "Welke van de volgende is géén primitief datatype in TypeScript?", options: ["string", "object", "number", "boolean"], answer: 1 },
  { question: "Wat is het resultaat van `typeof 'Dokkie'`?", options: ["string", "object", "text", "char"], answer: 0 },
  { question: "Welke variabele is correct gedefinieerd?", options: ["let 2name = 'Piet';", "let userName = 'Sara';", "const = 'event';", "var user-age = 22;"], answer: 1 },
  { question: "Wat doet het `const` keyword?", options: ["Variabele kan niet meer overschreven worden", "Variabele is altijd een string", "Variabele is privé", "Variabele wordt verwijderd na gebruik"], answer: 0 },
  { question: "Welke waarde kan een `boolean` aannemen?", options: ["1 en 0", "waar en niet waar", "true en false", "ja en nee"], answer: 2 },
  { question: "Wat krijg je als je `let x; console.log(x);` uitvoert?", options: ["null", "0", "undefined", "\"\""], answer: 2 },
  { question: "Wat is een voorbeeld van type inference in TypeScript?", options: ["let naam: string = 'Lisa';", "let naam = 'Lisa';", "let naam: any = 'Lisa';", "let naam;"], answer: 1 },
  { question: "Welk symbool gebruik je voor string concatenatie?", options: ["+", "&", "*", "concat"], answer: 0 },
  { question: "Wat is een voordeel van TypeScript t.o.v. JavaScript?", options: ["Sneller uitvoeren in de browser", "Minder code schrijven", "Type checking tijdens het programmeren", "Automatisch design genereren"], answer: 2 },
  { question: "Wat is het resultaat van `Number('123')`?", options: ["'123'", "123", "NaN", "undefined"], answer: 1 },
  { question: "Hoe definieer je een array met strings in TypeScript?", options: ["let events: string[] = ['concert','borrel'];", "let events = {'concert','borrel'};", "let events: array = ['concert','borrel'];", "let events: [string] = 'concert','borrel';"], answer: 0 },
  { question: "Wat is het verschil tussen `null` en `undefined`?", options: ["Geen verschil", "null = geen waarde, undefined = niet gedefinieerd", "null is voor strings, undefined voor nummers", "null is automatisch, undefined is handmatig"], answer: 1 },
  { question: "Welk van deze is géén geldig identifier?", options: ["_eventList", "Event2", "let", "$user"], answer: 2 },

  
  { question: "Wat doet een `if` statement?", options: ["Herhaalt code", "Voert code uit op basis van een voorwaarde", "Maakt een variabele", "Sluit een functie af"], answer: 1 },
  { question: `Wat is de uitkomst?<br><pre><code>let aantal = 3;
if (aantal > 5) {
  console.log("Veel");
} else {
  console.log("Weinig");
}</code></pre>`, options: ["Veel", "Weinig", "Niets", "Error"], answer: 1 },
  { question: "Wat is de juiste operator voor gelijkheid in TypeScript?", options: ["=", "==", "===", ":="], answer: 2 },
  { question: "Wanneer gebruik je `===` in plaats van `==`?", options: ["Alleen waarden vergelijken", "Ook datatype vergelijken", "Altijd bij strings", "Alleen bij arrays"], answer: 1 },
  { question: `Welke code geeft 'Geen toegang' terug?<br><pre><code>let userRole = "guest";
if (userRole === "admin") {
  console.log("Toegang");
} else {
  console.log("Geen toegang");
}</code></pre>`, options: ["userRole='guest'", "userRole='admin'", "userRole='manager'", "A en C"], answer: 3 },

  { question: "Wat doet een `switch` statement?", options: ["Vergelijkt meerdere waarden met één variabele", "Herhaalt code", "Maakt arrays", "Controleert types"], answer: 0 },
  { question: "Wat gebeurt als je `break` vergeet in een switch-case?", options: ["Code stopt altijd direct", "De volgende case wordt ook uitgevoerd", "Je krijgt een foutmelding", "Switch werkt niet meer"], answer: 1 },
  { question: "Wat is de uitkomst? <br><pre><code>let x=10; if(x % 2===0){console.log('Even')} else {console.log('Oneven')}", options: ["Even", "Oneven", "Error", "undefined"], answer: 0 },

  { question: "Wat is een ternary operator?", options: ["Operator voor optellen", "Korte schrijfwijze voor if-else", "Speciale loop", "Array-methode"], answer: 1 },
  { question: "Welke ternary schrijfwijze is correct?", options: ["let msg=(score>50 ? 'Geslaagd':'Gezakt');", "let msg=(score>50 : 'Geslaagd' ? 'Gezakt');", "let msg=? score>50:'Geslaagd':'Gezakt';", "let msg=(score>50) if 'Geslaagd' else 'Gezakt';"], answer: 0 },

  
  { question: "Welke loop gebruik je als je niet weet hoe vaak iets herhaald moet worden?", options: ["for", "while", "foreach", "switch"], answer: 1 },
  { question: `Wat is de uitkomst?<br><pre><code>for (let i=0; i<3; i++) {
  console.log(i);
}</code></pre>`, options: ["0 1 2", "1 2 3", "0 1 2 3", "Error"], answer: 0 },
  { question: "Welke loop is geschikt om door een array te itereren?", options: ["for-of", "while", "if-else", "switch"], answer: 0 },
  { question: "Wat doet events.push('nieuw event')?", options: ["Vervangt eerste element", "Voegt toe aan einde", "Verwijdert laatste element", "Voegt toe aan begin"], answer: 1 },
  { question: "Wat doet events.pop()?", options: ["Verwijdert eerste element", "Verwijdert laatste element", "Verwijdert alle elementen", "Geeft de lengte"], answer: 1 },
  { question: "Wat is de lengte van ['a','b','c']?", options: ["2", "3", "4", "undefined"], answer: 1 },
  { question: "Wat doet forEach()?", options: ["Loopt door alle elementen", "Verwijdert alle elementen", "Sorteert array", "Maakt nieuwe array"], answer: 0 },
  { question: "Welke methode gebruik je om een array te filteren?", options: ["forEach", "map", "filter", "reduce"], answer: 2 },
  { question: `Wat is de uitkomst?<br><pre><code>let nums = [1,2,3];
let doubled = nums.map(n => n*2);
console.log(doubled);
</code></pre>`, options: ["[1,2,3]", "[2,4,6]", "[1,4,9]", "undefined"], answer: 1 },

  { question: "Welke loop kan oneindig doorgaan als je niet oplet?", options: ["for", "while", "allebei", "geen"], answer: 2 },
  { question: "Wat doet break in een loop?", options: ["Stopt loop direct", "Slaat iteratie over", "Gaat terug naar begin", "Maakt nieuwe loop"], answer: 0 },
  { question: "Wat doet continue in een loop?", options: ["Stopt loop", "Springt naar volgende iteratie", "Verwijdert element", "Reset variabele"], answer: 1 },
  { question: "Hoe print je alle elementen van events met for-of?", options: ["for(let e in events){console.log(e)}", "for(let e of events){console.log(e)}", "for(let e=0;e<events.length;e++){console.log(e)}", "foreach(events as e){console.log(e)}"], answer: 1 },
  { question: "Wat is een toepassing van arrays in Dokkie?", options: ["Opslaan van evenementen", "CSS stijlen", "HTML pagina’s", "Foutmeldingen"], answer: 0 },
  { question: "Hoe verwijder je een element uit een array op index 2?", options: ["events.pop(2)", "events.splice(2,1)", "events.remove(2)", "delete events[2]"], answer: 1 }
];


  let currentQuestion = 0;
  const userAnswers = new Array(questions.length).fill(null);
  let score = 0;

  
  const startScreenEl = document.getElementById("start-screen");
  const startBtn = document.getElementById("start-btn");
  const quizEl = document.getElementById("quiz");
  const questionEl = document.getElementById("question");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const prevBtn = document.getElementById("prev-btn");
  const resultEl = document.getElementById("result");
  const scoreEl = document.getElementById("score");
  const progressEl = document.getElementById("progress");
  const restartBtn = document.getElementById("restart-btn");
  const backToStartBtn = document.getElementById("back-to-start-btn");

  
  const wrongListEl = document.createElement("div");
  wrongListEl.id = "wrong-answers";
  resultEl.appendChild(wrongListEl);

  startBtn.addEventListener("click", () => {
    startScreenEl.classList.add("hidden");
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    resetAnswers();
    currentQuestion = 0;
    loadQuestion();
  });

  prevBtn.addEventListener("click", () => {
    if (currentQuestion === 0) return;
    currentQuestion--;
    loadQuestion();
  });

  nextBtn.addEventListener("click", () => {
    if (userAnswers[currentQuestion] === null) {
      alert("Kies eerst een antwoord voordat je verdergaat.");
      return;
    }
    if (currentQuestion === questions.length - 1) {
      calculateScore();
      showResult();
    } else {
      currentQuestion++;
      loadQuestion();
    }
  });

  restartBtn.addEventListener("click", () => {
    resetAnswers();
    currentQuestion = 0;
    resultEl.classList.add("hidden");
    quizEl.classList.remove("hidden");
    loadQuestion();
  });

  backToStartBtn.addEventListener("click", () => {
    resultEl.classList.add("hidden");
    quizEl.classList.add("hidden");
    startScreenEl.classList.remove("hidden");
  });

  function resetAnswers() {
    for (let i = 0; i < userAnswers.length; i++) userAnswers[i] = null;
    score = 0;
    wrongListEl.innerHTML = "";
  }

  function loadQuestion() {
    const q = questions[currentQuestion];
    if (!q) return;

    questionEl.innerHTML = q.question; 
    optionsEl.innerHTML = "";

    q.options.forEach((opt, index) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option";
      btn.textContent = opt;
      btn.setAttribute("data-index", String(index));
      if (userAnswers[currentQuestion] === index) {
        btn.classList.add("selected");
      }
      btn.addEventListener("click", () => selectAnswer(index));
      optionsEl.appendChild(btn);
    });

    progressEl.textContent = `Vraag ${currentQuestion + 1} van ${questions.length}`;
    prevBtn.disabled = currentQuestion === 0;
    nextBtn.textContent = (currentQuestion === questions.length - 1) ? "Afronden" : "Volgende";
    nextBtn.disabled = (userAnswers[currentQuestion] === null);
  }

  function selectAnswer(index) {
    userAnswers[currentQuestion] = index;
    const optionButtons = optionsEl.querySelectorAll(".option");
    optionButtons.forEach(btn => {
      const btnIndex = Number(btn.getAttribute("data-index"));
      btn.classList.toggle("selected", btnIndex === index);
    });
    nextBtn.disabled = false;
  }

  function calculateScore() {
    score = 0;
    for (let i = 0; i < questions.length; i++) {
      if (userAnswers[i] === questions[i].answer) score++;
    }
  }

  function showResult() {
    quizEl.classList.add("hidden");
    resultEl.classList.remove("hidden");
    scoreEl.textContent = `Je hebt ${score} van de ${questions.length} goed!`;

    
    wrongListEl.innerHTML = "<h3>Jouw fouten:</h3>";
    const ul = document.createElement("ul");
    for (let i = 0; i < questions.length; i++) {
      if (userAnswers[i] !== questions[i].answer) {
        const li = document.createElement("li");
        li.innerHTML = `
          <strong>Vraag ${i+1}:</strong> ${questions[i].question}<br/>
          Jouw antwoord: <span style="color:red">${questions[i].options[userAnswers[i]] ?? "(geen)"}</span><br/>
          Correct antwoord: <span style="color:green">${questions[i].options[questions[i].answer]}</span>
        `;
        ul.appendChild(li);
      }
    }
    if (ul.children.length === 0) {
      wrongListEl.innerHTML += "<p>Geweldig! Je had alles goed 🎉</p>";
    } else {
      wrongListEl.appendChild(ul);
    }
  }

  startScreenEl.classList.remove("hidden");
  quizEl.classList.add("hidden");
  resultEl.classList.add("hidden");
});
