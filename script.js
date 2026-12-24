// PASSWORD
// NOTE: This is a front-end welcome screen, not secure authentication.

const correctPassword = "06132013";

const passwordScreen = document.getElementById("passwordScreen");
const passwordInput = document.getElementById("passwordInput");
const passwordMessage = document.getElementById("passwordMessage");

const entrance = document.getElementById("entrance");
const archive = document.getElementById("archive");
const door = document.getElementById("door");


function unlockWebsite() {

  if (passwordInput.value === correctPassword) {

    passwordMessage.textContent = "Welcome to your little world ♡";

    passwordScreen.style.transition = "opacity .9s";
    passwordScreen.style.opacity = "0";

    setTimeout(() => {
      passwordScreen.remove();
    }, 900);

  } else {

    passwordMessage.textContent = "Oops! That's not the right key ♡";

    passwordInput.value = "";
    passwordInput.focus();

  }

}


document
  .getElementById("unlockButton")
  .addEventListener("click", unlockWebsite);


passwordInput.addEventListener("keydown", e => {

  if (e.key === "Enter") {
    unlockWebsite();
  }

});



// OPEN THE DOOR

document.getElementById("openDoor").addEventListener("click", () => {

  door.classList.add("open");

  setTimeout(() => {

    entrance.style.opacity = "0";
    entrance.style.transform = "scale(1.025)";

  }, 850);


  setTimeout(() => {

    entrance.style.display = "none";

    archive.classList.add("visible");

    requestAnimationFrame(() => {
      archive.classList.add("show");
    });

  }, 1750);

});



// SNOWFALL

const snow = document.getElementById("snow");

for (let i = 0; i < 75; i++) {

  const flake = document.createElement("span");

  flake.className = "snowflake";

  flake.textContent = i % 5 === 0 ? "✧" : "❄";

  flake.style.left = Math.random() * 100 + "%";

  flake.style.fontSize = (Math.random() * 9 + 6) + "px";

  flake.style.animationDuration = (Math.random() * 9 + 8) + "s";

  flake.style.animationDelay = (-Math.random() * 15) + "s";

  flake.style.opacity = (Math.random() * .55 + .2).toFixed(2);

  snow.appendChild(flake);

}



// CHRISTMAS TREE ORNAMENTS

const ornaments = document.getElementById("ornaments");

const ornamentPositions = [

  [48, 105],
  [38, 155],
  [58, 175],
  [29, 220],
  [48, 235],
  [69, 220],
  [20, 285],
  [39, 300],
  [57, 285],
  [78, 310],
  [13, 360],
  [30, 385],
  [48, 370],
  [67, 390],
  [85, 365],
  [25, 445],
  [43, 455],
  [61, 440],
  [77, 455],
  [51, 510]

];


ornamentPositions.forEach((p, i) => {

  const o = document.createElement("span");

  o.className =
    "ornament " +
    (i % 4 === 0 ? "red" : i % 5 === 0 ? "purple" : "");

  o.style.left = p[0] + "%";
  o.style.top = p[1] + "px";

  ornaments.appendChild(o);

});



// FEATURE NAVIGATION

document.querySelectorAll("[data-scroll]").forEach(btn => {

  btn.addEventListener("click", () => {

    document
      .querySelector(btn.dataset.scroll)
      .scrollIntoView({
        behavior: "smooth"
      });

  });

});



// BTS STARS

const starNotes = {

  "RM":
    "It's okay to shed tears, but don't let yourself fall apart, no matter how hard it is to live when all we want is to go somewhere nothing can hurt us, we must not give up on life, amazing days will come. ♡",

  "Jin":
    "It's okay if you make mistakes. It's not like I know everything. I make mistakes, too.",

  "SUGA":
    "If you can't hold it back, it's okey to cry.You're already more than enough to be loved",

  "j-hope":
    "No matter how difficult things are, don't lose hope",

  "Jimin":
    "I hope you never give up. Remember there is a person here in Korea, in the city of Seoul, who understands you.",

  "V":
    "when things get hard, stop for a while and look back and see how far you've come. dont forget how rewarding it is. you are the most beautiful flower, more than anyone in this world.",

  "Jung Kook":
    "Even if we're filled with scars We can smile, if we're together."

};


document.querySelectorAll("#starRow button").forEach(btn => {

  btn.addEventListener("click", () => {

    document
      .querySelectorAll("#starRow button")
      .forEach(b => b.classList.remove("selected"));

    btn.classList.add("selected");

    document.getElementById("starMessage").textContent =
      starNotes[btn.dataset.star];

  });

});



// TAEKOOK SECRET NOTE

document.getElementById("taekookReveal").addEventListener("click", () => {

  const note = document.getElementById("taekookNote");

  note.hidden = !note.hidden;

  document.getElementById("taekookReveal").textContent =
    note.hidden ? "OPEN A SECRET NOTE" : "CLOSE THE NOTE";

});



// MUSIC PLAYER

const audio = document.getElementById("audioPlayer");

const record = document.getElementById("record");

const nowPlaying = document.getElementById("nowPlaying");

const playPause = document.getElementById("playPause");

const playlist = document.getElementById("playlist");

const dropTarget = document.getElementById("dropTarget");

const seekBar = document.getElementById("seekBar");



let tracks = [...document.querySelectorAll(".track-card")].map(button => ({

  title: button.dataset.title,

  src: button.dataset.src,

  button: button

}));


let currentTrack = -1;



// PLAY A SONG

function playTrack(index) {

  if (index < 0 || index >= tracks.length) {
    return;
  }

  currentTrack = index;

  const track = tracks[index];

  audio.src = track.src;

  nowPlaying.textContent =
    "NOW PLAYING · " + track.title.toUpperCase();


  audio.play()

    .then(() => {

      playPause.textContent = "Ⅱ";

      record.classList.add("spinning");

    })

    .catch(() => {

      nowPlaying.textContent =
        "ADD THE AUDIO FILE · " + track.title.toUpperCase();

      record.classList.remove("spinning");

    });

}



// PLAY / PAUSE

function togglePlayback() {

  if (!audio.src) {

    if (tracks.length) {
      playTrack(0);
    }

    return;

  }


  if (audio.paused) {

    audio.play()

      .then(() => {

        playPause.textContent = "Ⅱ";

        record.classList.add("spinning");

      })

      .catch(() => {});

  } else {

    audio.pause();

    playPause.textContent = "▶";

    record.classList.remove("spinning");

  }

}



// PLAYER BUTTONS

playPause.addEventListener("click", togglePlayback);


document.getElementById("prevTrack").addEventListener("click", () => {

  playTrack((currentTrack - 1 + tracks.length) % tracks.length);

});


document.getElementById("nextTrack").addEventListener("click", () => {

  playTrack((currentTrack + 1) % tracks.length);

});



// AUDIO EVENTS

audio.addEventListener("play", () => {

  playPause.textContent = "Ⅱ";

  record.classList.add("spinning");

});


audio.addEventListener("pause", () => {

  playPause.textContent = "▶";

  record.classList.remove("spinning");

});


audio.addEventListener("ended", () => {

  playTrack((currentTrack + 1) % tracks.length);

});


audio.addEventListener("timeupdate", () => {

  if (audio.duration) {

    seekBar.value =
      (audio.currentTime / audio.duration) * 100;

  }

});



seekBar.addEventListener("input", () => {

  if (audio.duration) {

    audio.currentTime =
      (seekBar.value / 100) * audio.duration;

  }

});



// SELECT A TRACK

function chooseTrack(card) {

  const index = tracks.findIndex(track => track.button === card);

  if (index >= 0) {

    playTrack(index);

  }

}



playlist.addEventListener("click", e => {

  const card = e.target.closest(".track-card");

  if (card) {

    chooseTrack(card);

  }

});



// DRAG AND DROP

playlist.addEventListener("dragstart", e => {

  const card = e.target.closest(".track-card");

  if (card) {

    card.classList.add("dragging");

    e.dataTransfer.setData("text/plain", card.dataset.title);

  }

});


playlist.addEventListener("dragend", e => {

  const card = e.target.closest(".track-card");

  if (card) {

    card.classList.remove("dragging");

  }

});



function allowDrop(e) {

  e.preventDefault();

  dropTarget.classList.add("over");

}


dropTarget.addEventListener("dragover", allowDrop);


dropTarget.addEventListener("dragleave", () => {

  dropTarget.classList.remove("over");

});


dropTarget.addEventListener("drop", e => {

  e.preventDefault();

  dropTarget.classList.remove("over");

  const title = e.dataTransfer.getData("text/plain");

  const index = tracks.findIndex(track => track.title === title);

  if (index >= 0) {

    playTrack(index);

  }

});



// ADD YOUR OWN MUSIC

document.getElementById("songUpload").addEventListener("change", e => {

  [...e.target.files].forEach(file => {

    const url = URL.createObjectURL(file);

    const card = document.createElement("button");

    card.className = "track-card";

    card.draggable = true;


    card.innerHTML = `
      <span class="vinyl-mini">♫</span>
      <span>
        <b></b>
        <small>YOUR ADDED TRACK</small>
      </span>
      <span>＋</span>
    `;


    card.querySelector("b").textContent =
      file.name.replace(/\.[^.]+$/, "");


    playlist.appendChild(card);


    const track = {

      title: file.name.replace(/\.[^.]+$/, ""),

      src: url,

      button: card

    };


    tracks.push(track);


    card.addEventListener("click", () => {

      playTrack(tracks.indexOf(track));

    });


    card.addEventListener("dragstart", ev => {

      ev.dataTransfer.setData("text/plain", track.title);

    });

  });


  e.target.value = "";

});