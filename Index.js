const BASE_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";
const form = document.getElementById("searchForm");
const input = document.getElementById("wordInput");
const result = document.getElementById("results");
const errorDiv = document.getElementById("error");
const audioBtn = document.getElementById("audioBtn");

let audio = null;
// form update
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const word = input.value.trim();

  if (!word) {
    showError("Please enter a word.");
    return;
  }

  result.innerHTML = "Loading...";
  errorDiv.textContent = "";
  audio = null;

  try {
    const response = await fetch(`${BASE_URL}${word}`);

    if (!response.ok) {
      throw new Error("Word not found.");
    }

    const data = await response.json();
    renderWord(data);

  } catch (error) {
    result.innerHTML = "";
    showError(error.message);
  }
});

// DOM-update
function renderWord(data) {
  result.innerHTML = "";

  const wordData = data[0];

  // Word title
  const title = document.createElement("h2");
  title.textContent = wordData.word;
  result.appendChild(title);
  // audio
  const phoneticAudio = wordData.phonetics.find(p => p.audio);

  if (phoneticAudio?.audio) {
    audio = new Audio(phoneticAudio.audio);
    audioBtn.style.display = "block";
  } else {
    audio = null;
    audioBtn.style.display = "none";
  }
  // meanings
  wordData.meanings.forEach((meaning) => {
    const partOfSpeech = document.createElement("h3");
    partOfSpeech.textContent = meaning.partOfSpeech;
    result.appendChild(partOfSpeech);

    meaning.definitions.forEach((def) => {
      const definition = document.createElement("p");
      definition.textContent = `Definition: ${def.definition}`;
      result.appendChild(definition);

      // Examples
      if (def.example) {
        const example = document.createElement("p");
        example.textContent = `Example: ${def.example}`;
        result.appendChild(example);
      }
      // if theres any synonyms
      if (def.synonyms && def.synonyms.length > 0) {
        const synonyms = document.createElement("p");
        synonyms.textContent = `Synonyms: ${def.synonyms.join(", ")}`;
        result.appendChild(synonyms);
      }
    });
  });
}


audioBtn.addEventListener("click", () => {
  if (audio) {
    audio.play();
  } else {
    showError("No pronunciation available.");
  }
});

function showError(message) {
  errorDiv.textContent = message;
}