let button = document.querySelector("button");
let img1 = document.querySelector(".image1");
let img2 = document.querySelector(".image2");
let result = document.querySelector("h2");
let imgName = "dice"

button.addEventListener("click", ()=>{
    let player1 = Math.round(Math.random()*5)+1;
    let player2 = Math.round(Math.random()*5)+1;
    if(player1>player2){
        result.textContent = "Player 1 wins 🏳️"
    }else if(player2 > player1){
        result.textContent = "🏳️ Player 2 wins"
    }else{
        result.textContent = "Its a draw!"
    }
    img1.src = "./Images/dice"+player1+".png";
    img2.src = "./Images/dice"+player2+".png";
})