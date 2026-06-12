// let boxes=document.querySelectorAll(".box");
// let resetBtn=document.querySelectorAll("#reset-btn");

// let turnO=true;
// const winPatterns=[
//     [0,1,2],
//     [0,3,6],
//     [0,4,8],
//     [1,4,7],
//     [2,5,8],
//     [2,4,6],
//     [3,4,5],
//     [6,7,8],
// ];
// boxes.forEach((box) =>{
//     box.addEventListener("click",()=>{
//         console.log("box was clicked");
//         if(turnO){
//             box.innerText="O";
//             turnO=false;
//         }else{
//             box.innerText="X";
//         turnO=true;
//         }
//         box.disabled=true;
//     });
// });
// const checkWinner = ()=>{
//     for( let pattern of winPatterns){
//      let pos1Val =boxes[pattern[0]].innerText;
//      let pos2Val =boxes[pattern[1]].innerText;
//      let pos3Val =boxes[pattern[2]].innerText;
//      if(pos1Val!="" && pos2Val!="" && pos3Val!=""){
//         if(pos1Val===pos2Val&&pos2Val===pos3Val){
//             console.log("Winner",pos1Val);
//         }
//      }
//     }
// }
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;
let board = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

cells.forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick() {
    const index = this.dataset.index;

    if (board[index] !== "" || !gameActive) {
        return;
    }

    board[index] = currentPlayer;
    this.textContent = currentPlayer;

    checkWinner();
}

function checkWinner() {
    let roundWon = false;

    for (let i = 0; i < winningConditions.length; i++) {
        const [a, b, c] = winningConditions[i];

        if (
            board[a] &&
            board[a] === board[b] &&
            board[a] === board[c]
        ) {
            roundWon = true;
            break;
        }
    }

    if (roundWon) {
        statusText.innerHTML =
            `🎉 Woohoo! Congratulations! Player ${currentPlayer} Wins! 🏆`;
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        statusText.innerHTML = "🤝 It's a Draw!";
        gameActive = false;
        return;
    }

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.innerHTML = `Player ${currentPlayer}'s Turn`;
}

function restartGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameActive = true;

    statusText.innerHTML = "Player X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}

