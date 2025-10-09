//const myHeading = document.querySelector("h1");
//myHeading.textContent = "Hello world!";

document.querySelector("html").addEventListener("click",function(){
    alert("にゃー！");
});

const myImage = document.querySelector("img");

myImage.onclick = () => {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "imag/cat.jpeg") {
    myImage.setAttribute("src", "imag/cat2.jpeg");
  } else {
    myImage.setAttribute("src", "imag/cat.jpeg");
  }
};