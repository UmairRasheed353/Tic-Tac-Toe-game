let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let newGameBtn = document.querySelector("#new-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");
let clickSound = new Audio("click_sound.wav");
let WinSound = new Audio("win_sound.wav");
let drawSound = new Audio("draw_sound.wav");


let turn0 = true;
let count = 0; 

const winPattrens = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
]

const resetGame = () => {
    turn0 = true;
    enableBoxes();
    count = 0; 
    msgContainer.classList.add("hide");
}

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turn0) {
             box.innerText = "O";
            box.classList.add("o");
            turn0 = false
        } else {
            box.innerText = "X";
            box.classList.add("x");
            turn0 = true;
        }
        box.disabled = true;
        count++;
        checkWinner();
        clickSound.play();
        

    })
})

const disableBoxes = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
}
const enableBoxes = () => {
    for (let box of boxes) {
        box.disabled = false;
        box.innerText = "";
        box.classList.remove("x", "o","win");
    }
}

const showWinner = (winner, pattren) => {
    msg.innerText = `Congratulations! Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    boxes[pattren[0]].classList.add("win");
    boxes[pattren[1]].classList.add("win");
    boxes[pattren[2]].classList.add("win");
    disableBoxes();
    WinSound.play();
}
const gameDraw = () => {
    msg.innerText = "Match was Draw!";
    msgContainer.classList.remove("hide");
    disableBoxes();
    drawSound.play(); 
}
const checkWinner = () => {
     let winnerFound = false;
    for (let pattren of winPattrens) {
        let pos1val = boxes[pattren[0]].innerText;
        let pos2val = boxes[pattren[1]].innerText;
        let pos3val = boxes[pattren[2]].innerText;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                showWinner(pos1val,pattren);
                winnerFound = true;
            }
        }
    }
    if (!winnerFound && count === 9) {
        gameDraw();
    }
}

newGameBtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);