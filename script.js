
const whiteKeys = [
  {
    key: "C",
    code: "KeyC",
    sound: "sounds/Digital_piano.mp3"
  },
  {
    key: "D",
    code: "KeyD",
    sound: "sounds/Forte (1).mp3"
  },
  {
    key: "E",
    code: "KeyE",
    sound: "sounds/Grand_Piano.mp3"
  },
  {
    key: "F",
    code: "KeyF",
    sound: "sounds/Keyboard.mp3"
  },
  {
    key: "G",
    code: "KeyG",
    sound: "sounds/Percussive_Keys.mp3"
  },
  {
    key: "A",
    code: "KeyA",
    sound: "sounds/Piano_Crescendo.mp3"
  },
  {
    key: "B",
    code: "KeyB",
    sound: "sounds/Piano_Expressions.mp3"
  }
];



const blackKeys = [
  {
    key: "C#",
    code: "KeyW",
    sound: "sounds/Bandstand_Piano.mp3"
  },
  {
    key: "D#",
    code: "KeyT",
    sound: "sounds/Piano_Crescendo.mp3"
  },
  {
    key: "F#",
    code: "KeyX",
    sound: "sounds/Percussive_Keys.mp3"
  },
  {
    key: "G#",
    code: "KeyY",
    sound: "sounds/Grand_Piano.mp3"
  },
  {
    key: "A#",
    code: "KeyU",
    sound: "sounds/Forte (1).mp3"
  }
];



let whiteKeyboard = document.querySelectorAll(".white-key")
whiteKeyboard.forEach((key) => {
  key.addEventListener("click", (e) => {
    const keyName = key.dataset.key;

    const found = whiteKeys.find(e => e.key === keyName);
    if (found) new Audio(found.sound).play()





  })
})
let blackKeyboard = document.querySelectorAll(".black-key")
blackKeyboard.forEach((key) => {
  key.addEventListener("click", (e) => {
    const keyName = key.dataset.key;

    const found = blackKeys.find(e => e.key === keyName);
    if (found) new Audio(found.sound).play()





  })
})

document.body.addEventListener("keydown", (dets) => {

  console.log(dets.code);
  whiteKeys.forEach((e) => {
    if (dets.code == e.code) {
      new Audio(e.sound).play();
    }


  })
  blackKeys.forEach((e) => {
    if (dets.code == e.code) {
      new Audio(e.sound).play();
    }


  })

})