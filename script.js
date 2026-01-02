/* Greeting */
const h = new Date().getHours();
greet.innerText =
  h < 12 ? "Good Morning 🤍" :
  h < 18 ? "Good Evening 🤍" :
           "Good Night 🤍";

/* QUESTIONS (6) */
const questions = [
  "Do you smile when you think of me? 🤍",
  "Do I make your days better?",
  "Would you choose me again?",
  "Do you feel safe with me?",
  "Do I matter to you?",
  "Do you love me? ❤️"
];

let qIndex = 0;
question.innerText = questions[qIndex];

/* YES / NO FUNCTIONS */
function answerYes(){
  // Play background music on first interaction
  document.getElementById("bgMusic").play();

  qIndex++;
  if(qIndex < questions.length){
    question.innerText = questions[qIndex];
  } else {
    endGame();
  }
}

function answerNo(){
  alert("No is not allowed 😌❤️");
}

/* AFTER GAME */
function endGame(){
  game.style.display = "none";

  loveText.innerText = "I lovvvvvvvveeeeee sooooo mucccccccchhhhhh";
  loveText.style.opacity = 1;

  setTimeout(()=>{
    bigHeart.style.opacity = 1;
  },1200);

  setTimeout(()=>{
    startMessages();
  },2600);
}

/* MESSAGES */
const messages = [
  "I didn’t want to say it simply…",
  "So I made this instead.",
  "Because you mean everything to me 🤍"
];

let msgIndex = 0, charIndex = 0;

function startMessages(){
  typeMsg();
}

function typeMsg(){
  if(charIndex < messages[msgIndex].length){
    text.innerHTML += messages[msgIndex].charAt(charIndex++);
    setTimeout(typeMsg,40);
  } else {
    msgIndex++;
    charIndex = 0;

    if(msgIndex < messages.length){
      setTimeout(()=>{
        text.innerHTML = "";
        typeMsg();
      },1200);
    } else {
      showPhotos();
    }
  }
}

/* PHOTOS */
const photos = ["us1.jpg","us2.jpg","us3.jpg"];
const captions = [
  "Some moments I never want to forget 🤍",
  "Where everything felt right",
  "My favorite memory with you"
];

let photoIndex = 0;

function showPhotos(){
  final.innerText = "You feel like home to me.";
  final.style.opacity = 1;

  photoBox.classList.add("show");
  caption.innerText = captions[0];

  function nextPhoto(){
    if(photoIndex >= photos.length - 1) return;

    setTimeout(()=>{
      memoryPhoto.style.opacity = 0;

      setTimeout(()=>{
        photoIndex++;
        memoryPhoto.src = photos[photoIndex];
        caption.innerText = captions[photoIndex];
        memoryPhoto.style.opacity = 1;
        nextPhoto();
      },1800);
    },4500);
  }
  nextPhoto();
}
