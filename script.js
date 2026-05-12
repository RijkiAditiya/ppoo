// NAVBAR EFFECT

window.addEventListener("scroll", function(){

  const header = document.querySelector("header");

  if(window.scrollY > 50){

    header.style.background = "#5a4517";
    header.style.boxShadow = "0 5px 10px rgba(0,0,0,0.2)";

  }else{

    header.style.background = "#6f5720";
    header.style.boxShadow = "none";

  }

});


// ANIMASI SKILL

const skillBars = document.querySelectorAll(".progress div");

window.addEventListener("load", ()=>{

  skillBars.forEach((bar)=>{

    bar.style.width = bar.classList.contains("html")
    ? "95%"
    : bar.classList.contains("css")
    ? "90%"
    : bar.classList.contains("js")
    ? "80%"
    : "75%";

  });

});