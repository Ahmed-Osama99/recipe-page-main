const mainContainer = document.querySelector(".container")
const footer = document.querySelector(".attribution");
//get clinet width in all browsers (new || old)
const viewportWidth =
  window.innerWidth ||
  document.documentElement.clientWidth ||
  document.body.clientWidth;
//if it mobile so add the footer inside the container
  if(viewportWidth <= 375){
    mainContainer.appendChild(footer);
  }