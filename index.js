const hideNav = document.getElementById("navber");
const heroHide = document.getElementById("hideHero");
const learnHide = document.getElementById('learn');
const faqHide = document.getElementById('faq')
const showLoader = () => {
  document.getElementById("loader").classList.remove("hidden");
  document.getElementById("lesson-details").classList.add("hidden");
};
const hideLoader = () => {
  document.getElementById("loader").classList.add("hidden");
  document.getElementById("lesson-details").classList.remove("hidden");
};
function removeActiveClass() {
  const activeBtn = document.getElementsByClassName("activated");
  for (let btn of activeBtn) {
    btn.classList.remove("activated");
  }
}
document.getElementById("checkpass")
  .addEventListener("click", function (event) {
    event.preventDefault();
    const userPass = document.getElementById("passValue").value;
    const username = document.getElementById("userName").value;
    if(!username){
      Swal.fire({
        icon: "error",
        title: "Enter Username",
        text: "Required a username like: test",
      });
      return;
    }
    if(parseInt(userPass) === 123456 && username){
      Swal.fire({
        title: "Login Success",
        icon: "success",
        draggable: true
      });
      hideNav.classList.remove("hidden");
      heroHide.classList.add("hidden");
      learnHide.classList.remove('hidden');
      faqHide.classList.remove('hidden')
    }else{
      Swal.fire({
        icon: "error",
        title: "check password",
        text: "enter password: 123456",
      });
    }
  });
  document.getElementById('logOut').addEventListener('click',function(){
    hideNav.classList.add("hidden");
      heroHide.classList.remove("hidden");
      learnHide.classList.add('hidden');
      faqHide.classList.add('hidden')
  })

function loadLessonButton() {
  fetch("https://openapi.programming-hero.com/api/levels/all")
    .then((res) => res.json())
    .then((data) => lessonButton(data.data));
}

function lessonButton(levels) {
  const lessonbtn = document.getElementById("lesson-btn");
  lessonbtn.innerHTML = " ";
  levels.forEach((element) => {
    const lessonDiv = document.createElement("div");
    lessonDiv.innerHTML = `<button id="btn-${element.level_no}"  class="text-[#422AD5] border border-[#422AD5] px-4 py-3 hover:bg-[#422AD5] hover:text-white"><i class="fa-solid fa-book-open"></i> Lesson - ${element.level_no}
            </button>
            `;

    lessonDiv.firstElementChild.addEventListener("click", () => {
      fetchLesson(element.level_no);
    });
    lessonbtn.appendChild(lessonDiv);
  });
}

function fetchLesson(level_no) {
  showLoader();
  const hideButton = document.getElementById("hideButton");
  fetch(`https://openapi.programming-hero.com/api/level/${level_no}`)
    .then((res) => res.json())
    .then((data) => {
      hideButton.classList.add("hidden");
      removeActiveClass();
      const clickedButton = document.getElementById(`btn-${level_no}`);
      clickedButton.classList.add("activated");

      displayLesson(data.data);
    });
}
function displayLesson(words) {
  const detailsDiv = document.getElementById("lesson-details");
  detailsDiv.innerHTML = " ";
  
  if (words.length === 0) {
    const emptyLesson = document.createElement("div");
    detailsDiv.classList.remove("grid", "grid-cols-3" ,"content-center", "items-center", "overflow-x-hidden" ,"bg-[#F8F8F8]" , "rounded-md")
    emptyLesson.innerHTML = `
     <div class=" bg-[#F8F8F8] space-y-4 py-6 flex flex-col justify-center items-center text-center">
            <img class=" w-20 mx-auto" src="./assets/alert-error.png" alt="">
            <p class=" text-[#79716B] hind-silliguri text-sm">এই Lesson এ এখনো কোন Vocabulary যুক্ত করা হয়নি।</p>
            <h2 class="hind-siliguri font-medium text-4xl">নেক্সট Lesson এ যান</h2>
          </div>
    `;
    detailsDiv.appendChild(emptyLesson);
  } else{
    detailsDiv.classList.add("grid", "grid-cols-3" ,"content-center", "items-center", "overflow-x-hidden" ,"bg-[#F8F8F8]" , "rounded-md")
  }
  words.forEach((wordItem) => {
    const wordDiv = document.createElement("div");
    wordDiv.innerHTML = `
             <div
              class="bg-white w-[380px] h-full p-6 space-y-5 mx-4 my-6 border-white border rounded-md inline-block "
            >
              <h3 class="text-3xl font-bold">${wordItem.word}</h3>
              <p class="text-xl font-medium">Meaning/Pronunciation</p>
              <p class="hind-siliguri font-semibold text-3xl">
                    ${
                      wordItem.meaning ? `"${wordItem.meaning}"` : `"No Word Found"`
                    } /
                    ${
                      wordItem.pronunciation
                        ? wordItem.pronunciation
                        : "No Word Found"
                    }
            </p>

              <div class="flex justify-evenly">
                <button onclick= loadInfo(${
                  wordItem.id
                })><i class="fa-solid fa-circle-info p-2 hover:bg-slate-200 rounded-sm cursor-pointer"></i></button>
                <button> <i
                  class="fa-solid fa-volume-high p-2 hover:bg-slate-200 rounded-sm cursor-pointer "
                  onclick="speakWord('${wordItem.word}')"
                ></i></button>
              </div>
            </div>
        `;

    detailsDiv.appendChild(wordDiv);
  });
  hideLoader();
}

function loadInfo(wordID) {
  const url = `https://openapi.programming-hero.com/api/word/${wordID}`;
  fetch(url)
  .then((res) => res.json())
  .then(data => loadModal(data.data))
}
function loadModal(wordID){
  console.log(wordID);
 const modal= document.getElementById('my_modal_5');
 const synonymsHTML = wordID.synonyms.map(synonym => 
  `<span class="bg-[#EDF7FF] px-4 py-2 border border-[#D7E4EF] gap-3">${synonym}</span>`
).join('');
  modal.innerHTML = `
            <div class="modal-box">
              <h3 class="text-3xl font-semibold ">${wordID.word}(<i class="fa-solid fa-microphone-lines"></i>: ${wordID.pronunciation})</h3>
              <p class="pt-4 font-semibold text-2xl">Meaning </p>
              <p class="pt-4 text-2xl font-medium hind-siliguri">${wordID.meaning}</p>
              <p class="pt-4 font-semibold text-2xl">Example </p>
              <p class="pt-4 text-2xl">${wordID.sentence}</p>
              <p class="pt-4 hind-siliguri font-medium text-2xl"> সমার্থক শব্দ গুলো </p>
              <p class="px-4 py-1 flex gap-3"> ${synonymsHTML} </p>
              <div class="modal-action flex justify-start">
                <form method="dialog">
                  <!-- if there is a button in form, it will close the modal -->
                  <button class="btn bg-[#422AD5] text-white rounded-xl">Complete Learning</button>
                </form>
              </div>
            </div>
            `
modal.showModal();
  

}
// Function to enable pronunciation using text-to-speech
function speakWord(word) {
  const utterance = new SpeechSynthesisUtterance(word);
  speechSynthesis.speak(utterance);
}
loadLessonButton();
