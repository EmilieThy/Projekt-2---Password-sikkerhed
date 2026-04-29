const sceneElement = document.querySelector("#scene");
const choicesElement = document.querySelector("#choices");

const scenes = {
  start: {
    title: "Oprettelse af login til en ny hjemmeside",
    text: "Du skal til at oprette dig på en nu studieplatform, som f.eks. Canvas. Du bliver derfor bedt om at lave et kodeord til din konto.",
    choices: [
      { text: "Genbruge samme kodeord, som jeg bruger til mail og mange andre konti", next: "samePassword" },
      { text: "Lave et nyt og unikt kodeord", next: "strongPassword" }
    ]
  },

  samePassword: {
    title: "Nemt, hurtigt og ikke særlig sikkert",
    text: "Senere får du en notifikation om, at en anden hjemmeside, som også har dit genbrugte kodeord, de har haft et datalæk.",
    choices: [
      { text: "Ignorere det, fordi hvem skal bruge mit kodeord til noget?", next: "badEnding" },
      { text: "Lave nyt og unikt kodeord, og slå 2-faktor godkendelse til", next: "savedEnding" }
    ]
  },

  strongPassword: {
    title: "Sikkert valg",
    text: "Du laver et langt og unikt kodeord. Det er derfor svært at gætte, og tilhøre kun den pågældende hjemmeside.",
    choices: [
      { text: "Gem kodeord i en password manager", next: "goodEnding" },
      { text: "Skrive det ned på et stykke papir", next: "paperEnding" }
    ]
  },

  badEnding: {
    title: "Resultat: Din konto bliver misbrugt",
    text: "Uvedkommende får adgang til din konto, og kan nu se oplysninger, som adresse, kontakt info med mere.",
    result: "Note: Genbrug aldrig samme kodeord til flere konti. Især ikke dem med sensitiv persondata.",
    choices: [
      { text: "Prøv igen", next: "start" }
    ]
  },

  savedEnding: {
    title: "Resultat: Du genopretter din sikkerhed",
    text: "Du laver et nyt og unikt kodeord, samt tilføjer 2-faktor godkendelse. Det er nu meget svært for uvedkommende, at tilgå dine konti.",
    result: "Note: Tag datalæk seriøst, lav unikke kodeord og tilføj 2-faktor godkendelse, hvor det er muligt.",
    choices: [
      { text: "Start forfra", next: "start" }
    ]
  },

  goodEnding: {
    title: "Resultat: Sikker løsning",
    text: "Password manageren opbevare dit kodeord for dig. Du behøver derfor ikke, at huske alle dine lange og unikke kodeord selv.",
    result: "Note: Unikke og lange kodeord gemt i en password manager, er et sikkert og godt valg.",
    choices: [
      { text: "Start forfra", next: "start" }
    ]
  },

  paperEnding: {
    title: "Resultat: godt, men stadig usikkert",
    text: "Dit valg om et langt og unikt kodeord er godt, men opbevaring i fysisk form er risikabelt. Sedlen kan blive væk eller set af uvedkommende.",
    result: "Note: Kodeord bør opbevares sikkert og utilgengeligt for andre.",
    choices: [
      { text: "Start forfra", next: "start" }
    ]
  }
};

function showScene(sceneKey) {
  const scene = scenes[sceneKey];

  let html = `<h2>${scene.title}</h2><p>${scene.text}</p>`;

  if (scene.result) {
    html += `<p class="result">${scene.result}</p>`;
  }

  sceneElement.innerHTML = html;
  choicesElement.innerHTML = "";

  scene.choices.forEach(function(choice) {
    const button = document.createElement("button");
    button.textContent = choice.text;

    button.addEventListener("click", function() {
      showScene(choice.next);
    });

    choicesElement.appendChild(button);
  });
}

showScene("start");
