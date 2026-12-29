// A. Changing HTML Content and Attributes

// 1
document.getElementById("mainTitle").innerText = "Welcome to JavaScript DOM";

// 2
document.getElementById("introText").textContent = "Practice DOM manipulation today.";

// 3
document.getElementById("messageBox").innerHTML = "<strong>Learning JavaScript is fun!</strong>";

// 4
document.getElementById("learnLink").setAttribute("class", "highlight");

// 5
let link = document.getElementById("learnLink");
document.getElementById("linkText").textContent = link.href;


// B. Changing CSS Styles

// 6
document.getElementById("aboutText").style.color = "blue";

// 7
document.getElementById("noticeBox").style.backgroundColor = "lightgreen";

// 8
let cards = document.getElementsByClassName("card");
for (let card of cards) {
    card.style.border = "3px dashed black";
}

// 9
let headings = document.getElementsByTagName("h2");
for (let heading of headings) {
    heading.style.fontStyle = "italic";
}

// 10
document.querySelector(".skill").style.color = "red";

// 11
document.querySelectorAll(".skill").forEach(skill => {
    skill.style.margin = "10px";
});


// C. Adding, Removing and Replacing Elements

// 12
let python = document.createElement("li");
python.textContent = "Python";
document.getElementById("skillList").appendChild(python);

// 13
let oldNote = document.getElementById("oldNote");
document.getElementById("noteBox").removeChild(oldNote);

// 14
let newMessage = document.createElement("p");
newMessage.textContent = "Registration is now open.";
let updateBox = document.getElementById("updateBox");
updateBox.replaceChild(newMessage, document.getElementById("oldMessage"));

// 15
let git = document.createElement("li");
git.textContent = "Git";
let skillList = document.getElementById("skillList");
skillList.insertBefore(git, document.getElementById("cssSkill"));


// D. Additional DOM Practice

// 16
let message = document.getElementById("messageBox").innerHTML;
document.getElementById("linkText").textContent = message;

// 17
document.getElementById("learnLink").style.textDecoration = "none";

// 18
document.querySelector("p").textContent = "Welcome, web developers!";

// 19
document.querySelectorAll("div.card").forEach(card => {
    card.style.backgroundColor = "lightblue";
});

// 20
document.getElementsByTagName("p").forEach(p => {
    p.style.margin = "10px";
});

// 21
let paragraph = document.createElement("p");
paragraph.textContent = "We offer beginner-friendly courses.";
document.getElementById("aboutSection").appendChild(paragraph);

// 22
document.getElementById("jsSkill").remove();

// 23
document.querySelector("div.card").remove();

// 24
let webDesign = document.createElement("li");
webDesign.textContent = "Web Design";
document.getElementById("skillList").replaceChild(
    webDesign,
    document.getElementById("htmlSkill")
);

// 25
let important = document.createElement("p");
important.textContent = "Important update!";
let box = document.getElementById("updateBox");
box.insertBefore(important, document.getElementById("oldMessage"));