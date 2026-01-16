/* ========= MUSIC ========= */
const bgMusic = document.getElementById("bgMusic");

function startMusicOnce() {
  bgMusic.play().catch(() => {});
  document.removeEventListener("click", startMusicOnce);
}
document.addEventListener("click", startMusicOnce);

/* ========= FLOATING EFFECTS ========= */
function createFloatingEmoji(emoji, size, duration) {
  const el = document.createElement("div");
  el.textContent = emoji;
  el.style.position = "fixed";
  el.style.left = Math.random() * 100 + "vw";
  el.style.bottom = "-40px";
  el.style.fontSize = size;
  el.style.pointerEvents = "none";
  el.style.zIndex = "0";
  el.style.animation = `floatUp ${duration}s linear`;
  document.body.appendChild(el);

  setTimeout(() => el.remove(), duration * 1000);
}

setInterval(() => createFloatingEmoji("💖", "22px", 6), 500);
setInterval(() => createFloatingEmoji("🎈", "26px", 7), 800);

/* ========= FLOAT ANIMATION ========= */
const style = document.createElement("style");
style.textContent = `
@keyframes floatUp {
  from { transform: translateY(0); opacity: 1; }
  to { transform: translateY(-110vh); opacity: 0; }
}`;
document.head.appendChild(style);





/* ========= REVEAL SEQUENCE ========= */
const title = document.getElementById("title");
const gallery = document.getElementById("gallery");
const message = document.getElementById("message");

setTimeout(() => title.classList.add("reveal"), 500);
setTimeout(() => gallery.classList.add("reveal"), 2000);

/* ========= TYPEWRITER MESSAGE ========= */
const text = message.textContent;
message.textContent = "";

function typeText(index = 0) {
  if (index < text.length) {
    message.textContent += text.charAt(index);
    setTimeout(() => typeText(index + 1), 40);
  }
}

setTimeout(() => {
  message.classList.add("reveal");
  typeText();
}, 3500);



/* ========= SPECIAL MESSAGE + MUSIC ========= */
const specialPhoto = document.getElementById("specialPhoto");
const modal = document.getElementById("specialModal");
const closeModal = document.getElementById("closeModal");
const specialText = document.getElementById("specialText");
const normalMessage = document.getElementById("message");

/* New music for confession */
const confessionMusic = new Audio("assets/music/confession.mp3");
confessionMusic.loop = true;

const longMessage = `
Happy birthday Maricar,Marimar,Yayotkoo, to one of the most cheerful and funniest people i've ever met,thank you for being a part of my life,aram mo yottt kadamo 
ak barkada na na sangkay pero your different shutaka HAHAHAH dre ak maaram ano mayda Haim siguro ginsumpa ka ano HAHHAHAHHAH charizzz oo yottt 
iba ka ha mga nakilala ko na sangkay nag iisip ak bangin anak ka ni discaya HAHAHHAHA balitaw yottt ak wish la haim para ht imo birthay and yana 
na 2026 need mo maging strong need mo unahon imo self need mo mag heal and ayaw na isipa na imo ex ht nakaraan focus kita ht future para ht at mag
 pangarap, I know naa grabi an imo pag suffer for your past, did you remember han nagkaka chat kita nayakan ka na suko kana? ano nak yakan Haim dre 
 kita pwede sumuko ginpaparamdam lat haat ni Lord kun gaano kita katatag ht MGA problema and aadi la ako para Haim,syempree lab lab kita ehh, btw 
 yott adi pa actually it maaram ini he margaa and ak sangkay na lalaki na bff, yess Wray ak mag sumat Haim Kay nahadlok ako peroo yana gusto ig dakmol ak nawung HAHAHAH ngan usa pa nayakan he margaa na ig sumat itun maiintindihan mo kunu nayakan margaa HAHAHAHHA ok let goo did you remember na nagyakan ak Haim na mayda ak naruruyagan na babayi tas nagyakan kaa na wow goo bff support ak Haim,pero you dont know na Ikaw adto an ak gintutukoy, yesss yayott koo i've been fallen in love with you dre ak maaram Kay ano tigda ak fall is not about your beauty like as in ibaa ka shutakaa And yottt Subraa ak happy na pirme kita nagkakachat subraa as in bagat feeling Koo wray ko problema ha bug os na adlaw kaya salamat nga dakoo na pirme kita nagkakachat you know itun na feeling naa ramdam ko tanan I don't know what you have why I have been fallen with and Diba did you remember naa hala mainop ko ini I thought that time na he marimar ba ini?pero para la adto haak kayaa Yayottt thank you to much talagaa  na Pina feel mo haak na who am I and to feel love kaya ako once I fall in love iba haak it love pag maka love ako usa na tawo mas nakikilala ko ak kalugaringon  for strengths, weakness and my patience and I agree when I love someone I discovered more about myself and understand  my inner self more deeply kaya thank na pinaramdam mo haak na what is Love AHAHAHAHAH ginpipigilan ko ak nararamdaman peroo as in dre kaya, kaya yana nag confess ak Haim, dre ak magpipirit Haim baya nakaruyagon ak shutaaa HAHAHAHHA balitaw is ok kun ig reject mo ak pag confess, atleast for myself nagpaka totoo ak Haim ngan na dre ako na tak kalugaringon magtitkahilarom tak feeling Kay ako la ghap it na ool olan pero dre karuyag signgon is your fault Kay ano nafall ak,is my fault why i've been fallen with my best friend na nakilala ko ha online, I know na magigi alang kita or bangin umabot ha point na pag mabasa mo ini bangin Dre na kita mag chat Kay tungod na inamin ak, i'm really sorry yayottkoo, and oo grabii it imo gin aagian gusto ko mag stay pa kitaa gusto ko aadi la ako para Haim even mag hirayo kita gusto ko iparamdam Haim na dre nag uusaan ngan mayda mo nadadaopan kundi he ako, and yess damo naruruyag Haim and mayda na unaa I don't care kun hin o na una but for mee inamin ak Haim, kayaa yayottt happy birthday bestfriend hope dre kitam maging stranger, peroo I respect your decision, kayaa yott mag enjoy kaa Jan huh HAHHAHHAHA I love you best friend`;

/* Typewriter for long message */
function typeSpecialText(text, index = 0) {
  if (index < text.length) {
    specialText.textContent += text.charAt(index);
    setTimeout(() => typeSpecialText(text, index + 1), 35);
  }
}

specialPhoto.addEventListener("click", () => {
  modal.style.display = "flex";
  normalMessage.style.display = "none";

  bgMusic.pause();
  confessionMusic.play().catch(() => {});

  specialText.textContent = "";
  typeSpecialText(longMessage);
});

closeModal.addEventListener("click", () => {
  modal.style.display = "none";
  confessionMusic.pause();
});





// const bgMusic = document.getElementById("bgMusic");

// function startMusicOnce() {
//   bgMusic.play().catch(() => {
//     // silently fail if blocked (rare)
//   });
//   document.removeEventListener("click", startMusicOnce);
// }
// document.addEventListener("click", startMusicOnce);




// const heartsContainer = document.querySelector('.hearts');

// setInterval(() => {
//   const heart = document.createElement('div');
//   heart.innerHTML = '💖';
//   heart.style.position = 'fixed';
//   heart.style.left = Math.random() * 100 + 'vw';
//   heart.style.bottom = '0';
//   heart.style.fontSize = '24px';
//   heart.style.animation = 'floatUp 5s linear';

//   document.body.appendChild(heart);

//   setTimeout(() => {
//     heart.remove();
//   }, 5000);
// }, 500);



// const flowerContainer = document.querySelector('.flower');

// setInterval(() => {
//   const flowers = document.createElement('div');
//   flowers.innerHTML = '🎈';
//   flowers.style.position = 'fixed';
//   flowers.style.left = Math.random() * 100 + 'vw';
//   flowers.style.bottom = '0';
//   flowers.style.fontSize = '30px';
//   flowers.style.animation = 'floatUp 6s linear';

//   document.body.appendChild(flowers);

//   setTimeout(() => {
//     flowers.remove();
//   }, 5000);
// }, 500);


// const style = document.createElement('style');
// style.innerHTML = `
// @keyframes floatUp {
//   from { transform: translateY(0); opacity: 1; }
//   to { transform: translateY(-100vh); opacity: 0; }
// }`;
// document.head.appendChild(style);






// const openBtn = document.getElementById("openBtn");
// const countdownEl = document.getElementById("countdown");
// const statusText = document.getElementById("statusText");

// // SET BIRTHDAY DATE (YYYY, MM-1, DD)
// const birthday = new Date(2026, 0, 21, 0, 0, 0); 
// //const birthday = new Date(Date.now() + 2 * 60 * 1000); 


// // unlocks in 2 minutes

// // January = 0

// function updateCountdown() {
//   const now = new Date();
//   const diff = birthday - now;

//   if (diff <= 0) {
//     countdownEl.innerHTML = "🎉 It’s your day! 🎉";
//     statusText.innerHTML = "Happy Birthday, Maricar 💖";
//     openBtn.disabled = false;
//     openBtn.innerHTML = "Open Your Birthday Gift 🎁";
//     openBtn.onclick = () => window.location.href = "surprise.html";
//     return;
//   }

//   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
//   const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
//   const minutes = Math.floor((diff / (1000 * 60)) % 60);
//   const seconds = Math.floor((diff / 1000) % 60);

//   countdownEl.innerHTML =
//     `${days}d ${hours}h ${minutes}m ${seconds}s`;
// }

// updateCountdown();
// setInterval(updateCountdown, 1000);





// const title = document.getElementById("title");
// const gallery = document.getElementById("gallery");
// const message = document.getElementById("message");

// setTimeout(() => {
//   title.classList.add("reveal");
// }, 500);

// setTimeout(() => {
//   gallery.classList.add("reveal");
// }, 2000);

// setTimeout(() => {
//   message.classList.add("reveal");
// }, 3500);


// const text = message.innerHTML;
// message.innerHTML = "";

// function typeText(index = 0) {
//   if (index < text.length) {
//     message.innerHTML += text.charAt(index);
//     setTimeout(() => typeText(index + 1), 40);
//   }
// }

// setTimeout(() => {
//   message.classList.add("reveal");
//   typeText();
// }, 3500);


