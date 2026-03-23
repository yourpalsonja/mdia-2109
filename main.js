console.log(document);

// .querySelector returns FIRST (0th) match to the query
let selectedElement = document.querySelector(".subtitle");
let actionButton = document.querySelector(".action-button");
let isToggled = false;

actionButton.addEventListener("click", function () {
    if (isToggled) {
        selectedElement.textContent = "👻 spooky";
    } else {
        selectedElement.textContent = "💔 cursed";
    }
    isToggled = !isToggled;
});

let subSubTitle = document.createElement("h3");
subSubTitle.textContent = "This is a subtitle I made all by myself!";
selectedElement.appendChild(subSubTitle);

// .querySelectorAll returns a "NodeList" of all matches
// "NodeList" is SIMILAR to an array
// you can peform most array methods on a NodeList
// let allSubtitles = document.querySelectorAll(".subtitle");
// console.log(allSubtitles);

if (9 + 0 === 9) {
    subSubTitle.textContent = "Actually, changed my mind!";
} else {
    subSubTitle.textContent = "Actually, changed my mind, again!";
}
