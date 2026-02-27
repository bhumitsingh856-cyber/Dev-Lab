let turn1 = true;
const boxes = document.querySelectorAll(".box");
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (x || box.textContent != "") return;
    if (turn1) {
      
      box.textContent = "X";
      document.getElementsByClassName("turn")[0].textContent="0 Turn";
    } else {
      
      box.textContent = "O";
      document.getElementsByClassName("turn")[0].textContent="X Turn";
    }
    turn1 = !turn1;
    winner();
    full();
  });
});
let rst = () => {
  boxes.forEach((box) => {
    box.textContent = "";
    turn1 = true;
    x = false;
    document.getElementsByClassName("turn")[0].textContent="X turn";
    boxes.forEach((box)=>{
      box.style.backgroundColor="orange";
    })
  });
};
const resetBtn = document.getElementsByClassName("reset")[0];
resetBtn.addEventListener("click", () => {
  rst();
});
const newG = document.getElementsByClassName("newgame")[0];
newG.addEventListener("click", () => {
  rst();
  document.getElementsByClassName("win")[0].textContent = "Tic Tac Toe";

  newG.style.visibility = "hidden";
});
let arr = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];
let x = false;
let winner = () => {
  for (let i of arr) {
    let c1 = boxes[i[0]].textContent;
    let c2 = boxes[i[1]].textContent;
    let c3 = boxes[i[2]].textContent;
    if (c1 != "" && c2 != "" && c3 != "") {
      if (c1 == c2 && c2 == c3) {
        boxes[i[0]].style.backgroundColor = "red";
        boxes[i[1]].style.backgroundColor = "red";
        boxes[i[2]].style.backgroundColor = "red";
        document.getElementsByClassName(
          "win"
        )[0].textContent = `WINNER : ${c1}`;

        x = true;
        document.getElementsByClassName("newgame")[0].style.visibility =
          "visible";
        return;
      }
    }
  }
};
let full = () => {
  let isfull = [...boxes].every((box) => box.textContent != "");
  if (!x && isfull) {
    document.getElementsByClassName("win")[0].textContent =
      "It's a Tie try again !!";
    document.getElementsByClassName("newgame")[0].style.visibility = "visible";
  }
};
