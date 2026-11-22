let maze = [
  "ooooooooooooo-------oooooooooooo",
  "oxxxxxxxxxxxxxx---xxxxxxxxxxxxxo",
  "ox------------x---x-----------xo",
  "ox-xx-xxxxxx-xx---xxx-xxx-xxxxxo",
  "ox-xx------x--------x-x-x-----xo",
  "ox-xxxxxxx-xxxxx-xx-x-x-x-xxx-xo",
  "ox--x----x----x---x---x---x-x-xo",
  "oxxxxx-xxxxxx-x-T-x-xxxxxxx-x-xo",
  "ox---x---x----x---x-----------xo",
  "ox-T---x------xxxxx-xxxxx-xxxxxo",
  "ox-xxxxxxxx-x-x-T---------x---xo",
  "ox----------x-----xxxxxxxxx---xo",
  "ox-xxxxxxxxxxxxxx-----x-------xo",
  "ox--------x-----xxxxx-x-xxxxx-xo",
  "ox-xxxxxx-x-xxx-------x-x-----xo",
  "ox-----xTxxx--xxxxxxx---x-xxx-xo",
  "ox-xxx-x--x----------xxxx-x---xo",
  "ox-x---x-xx-xxxxxx-x--xxxxxxxxxo",
  "ox-xxx-x-x--x----x-xx-x---x---xo",
  "ox--x-------x--x----x---x---x---",
  "oxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxo",
  "oooooooooooooooooooooooooooooooo",
];
let scene;

window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  for(let r = 0; r < maze.length; r++){
    let row = maze[r];
    let cols = row.split("");
    for(let c = 0; c < cols.length; c++){
      if(cols[c] == "x"){
        new Bush(c,1,r)
      }
      else if(cols[c] == "T"){
        new Tree(c,1,r);
      }else if(cols[c]=="o"){
        new Rock(c,1,r)
      }
    }
    
  }

})