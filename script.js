function pronounceWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.lang = "en-EN"; // English
  window.speechSynthesis.speak(utterance);
}



const createElement = (arr) => {
  const htmlElements = arr.map((el) => `<span class="btn">${el}</span>`);
  return htmlElements.join(" ");
};

const manageSpinner = (status) => {
  if (status == true) {
    document.getElementById("spinner").classList.remove("hidden");
    document.getElementById("word-container").classList.add("hidden");
  } else {
    document.getElementById("word-container").classList.remove("hidden");
    document.getElementById("spinner").classList.add("hidden");
  }
};

const loadLessons = () => {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => displayLessons(data.data));
};

const removeActive = () => {
  const lessonButtons = document.querySelectorAll(".lesson-btn");
  lessonButtons.forEach((btn) => {
    btn.classList.remove("active");
  });
};

const loadLevelWord = (id) => {
  manageSpinner(true);
  fetch(`https://openapi.programming-hero.com/api/level/${id}`)
    .then((res) => res.json())
    .then((data) => {
      removeActive();
      const clickBtn = document.getElementById(`lesson-btn-${id}`);
      clickBtn.classList.add("active");

      displayLevelWords(data.data);
    });
};

const loadWordDetail = async (id) => {
  const url = `https://openapi.programming-hero.com/api/word/${id}`;
  const res = await fetch(url);
  const details = await res.json();
  displayWordDetails(details.data);
};

const displayWordDetails = (word) => {
  const detailsBox = document.getElementById("details-container");
  detailsBox.innerHTML = `
      <div class="">
              <h2 class="text-2xl font-bold">
                ${word.word} ( <i class="fa-solid fa-microphone-lines"></i> :${word.pronunciation})
              </h2>
            </div>
            <div class="">
              <h2 class="font-bold">meaning</h2>
              <p>${word.meaning}</p>
            </div>
            <div class="">
              <h2 class="font-bold">Example</h2>
              <p>${word.sentence}</p>
            </div>
            <div class="">
              <h2 class="font-bold">সমার্থক শব্দ গুলো</h2>
              <div class="">${createElement(word.synonyms)}</div>
            </div>
  `;
  document.getElementById("my_modal").showModal();
};

const displayLevelWords = (words) => {
  const wordContainer = document.getElementById("word-container");
  wordContainer.innerHTML = "";

  if (words.length == 0) {
    wordContainer.innerHTML = `
         <div class="text-center rounded-xl py-10 col-span-full font-bangla">
         <img class="mx-auto" src="./assets/alert-error.png" alt="">
          <p class="text-[#79716b] font-normal">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
          <h2 class="font-medium text-3xl pt-6">নেক্সট Lesson এ যান</h2>
        </div>
        `;
    manageSpinner(false);
    return;
  }

  words.forEach((word) => {
    const div = document.createElement("div");
    div.innerHTML = `
          <div class="bg-white rounded-xl shadow-sm space-y-4 text-center py-10 px-5">
          <h2 class="font-bold text-2xl">${word.word ? word.word : "did not found the word"}</h2>
          <p class="font-semibold">meaning</p>
          <div class="text-2xl font-medium font-bangla">${word.meaning ? word.meaning : "did not found the meaning"} / ${word.pronunciation ? word.pronunciation : "did not found the pronunciation"}</div>
          <div class="flex justify-between items-center">
            <button onclick="loadWordDetail(${word.id})" class="btn bg-[#1A91FF10]"><i class="fa-solid fa-circle-info"></i></button>
            <button onclick="pronounceWord('${word.word}')" class="btn bg-[#1A91FF10]"><i class="fa-solid fa-volume-high"></i></button>
          </div>
        </div>
        `;
    wordContainer.append(div);
  });
  manageSpinner(false);
};

const displayLessons = (lessons) => {
  const levelContainer = document.getElementById("level-container");
  levelContainer.innerHTML = "";
  for (let lesson of lessons) {
    const div = document.createElement("div");
    div.innerHTML = `
          <button id="lesson-btn-${lesson.level_no}" onclick='loadLevelWord(${lesson.level_no})' class="btn btn-outline btn-primary lesson-btn"
                  ><i class="fa-solid fa-circle-question"></i>lesson - ${lesson.level_no}</button
                >
        `;
    levelContainer.append(div);
  }
};

loadLessons();

document.getElementById('btn-search').addEventListener('click',() => {
  removeActive()
  const input = document.getElementById('input-search');
  const inputValue = input.value.trim().toLowerCase();
  console.log(inputValue)

  fetch('https://openapi.programming-hero.com/api/words/all')
  .then(res => res.json())
  .then(data => {
    const allWords =  data.data
    const filterWords = allWords.filter(word => word.word.toLowerCase().includes(inputValue));
    displayLevelWords(filterWords)
  })
})