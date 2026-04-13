console.log(document);

// .querySelector returns FIRST (0th) match to the query
let selectedElement = document.querySelector(".subtitle");
let curseButton = document.querySelector(".curse-button");
let stylingButton = document.querySelector(".styling-button");

let isCursed = false;
let willRun = false;

curseButton.addEventListener("click", function () {
    if (isCursed) {
        selectedElement.textContent = "👻 spooky";
    } else {
        selectedElement.textContent = "💔 cursed";
    }
    isCursed = !isCursed;
});

let emojiArray = ["🧯", "🌝", "🎀", "🦐"];

// for loop: initializer, condition
for (let i = 0; i < emojiArray.length; i++) {
    debugger;
    let counter = i;
    let currentEmoji = emojiArray[counter];
    debugger;
}

if (willRun) {
    console.log("JS RAN THIS LINE");
    let earlyVariable = "🐣";
    debugger;
    console.log("HAVEN'T MADE IT HERE YET");
    let lateVariable = "🥀";
    curseButton.textContent = "🪱 EW WOIMS!";
}

stylingButton.addEventListener("click", function () {
    document.querySelectorAll(".subtitle").forEach(function (currentTitle) {
        currentTitle.classList.toggle("cool-style");
    });
});

let subSubTitle = document.createElement("h3");
subSubTitle.textContent = "This is a subtitle I made all by myself!";
selectedElement.appendChild(subSubTitle);
