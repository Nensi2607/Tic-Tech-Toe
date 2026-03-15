document.addEventListener("DOMContentLoaded", () => {
    let reset = document.querySelector("#reset");
    let btns = document.querySelectorAll(".btn");
    let flag = true;       
    let gameOver = false;

    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8], 
        [0,4,8], [2,4,6]        
    ];

    function checkWinner() {
        for (let pattern of winPatterns) {
            let [a, b, c] = pattern;
            let valA = btns[a].innerText.trim();
            let valB = btns[b].innerText.trim();
            let valC = btns[c].innerText.trim();

            if (valA !== "" && valA === valB && valA === valC) {
                alert(`${valA} wins! 🎉 congratulations`);
                gameOver = true;
                return;
            }
        }

        if ([...btns].every(b => b.innerText.trim() !== "") && !gameOver) {
            alert("It's a draw! 🤝");
            gameOver = true;
        }
    }

    btns.forEach((val) => {
        val.addEventListener("click", () => {
            if (gameOver) return;               
            if (val.innerText.trim() !== "") return; 

  
            val.innerText = flag ? "O" : "X";
            flag = !flag;
            checkWinner();
        });
    });

    reset.addEventListener("click", () => {
        btns.forEach((val) => {
            val.innerText = "";
        });
        flag = true;
        gameOver = false;
    });
});
