let scene;
let dudeTemplate;
let mydude

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  dudeTemplate - document.getElementById("dudeTemplate")

      
  loop();
})

function loop(){

    
  window.requestAnimationFrame(loop);
}