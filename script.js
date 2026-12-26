// Task 1: get src
var src = document.getElementById("img1").getAttribute("src");
console.log("Image src: " + src);
document.write("Image src: " + src + "<br>");

// Task 2: change image
document.getElementById("imgBtn").onclick = function () {
  document.getElementById("img2").setAttribute("src", "images2.jpg");
  console.log("Image changed");
};

// Task 3: add placeholder
document.getElementById("nameBox").setAttribute("placeholder", "Enter your name");

// Task 4: remove disabled
var offBox = document.getElementById("offBox");
offBox.setAttribute("placeholder", "Locked");

document.getElementById("enableBtn").onclick = function () {
  offBox.removeAttribute("disabled");
  offBox.setAttribute("placeholder", "Now you can type");
  offBox.focus();
  console.log("Input enabled");
};
// Task 5: check class
var result = document.getElementById("para").hasAttribute("class");
console.log("Has class: " + result);
document.write("Has class: " + result);

// Task 6: change link
document.getElementById("linkBtn").onclick = function () {
  document.getElementById("link").setAttribute("href", "https://www.github.com");
  console.log("Link changed");
};