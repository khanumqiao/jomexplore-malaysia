// ======================================
// LOAD QUIZ RESULT
// ======================================

async function loadResult() {
    const penggunaId = Number(
        sessionStorage.getItem("penggunaId")
    );

    if (!penggunaId) {
        window.location.href = "index.html";
        return;
    }

    try {
        await bukaDB();

        const keputusan = dapatkanKeputusanTerakhir(penggunaId);

        if (!keputusan) {
            alert("No quiz result found.");
            window.location.href = "menu.html";
            return;
        }

        paparKeputusan(keputusan);

    } catch (error) {
        console.error("Result error:", error);
        alert("Unable to load quiz result.");
    }
}


// ======================================
// DISPLAY RESULT
// ======================================

function paparKeputusan(keputusan) {
    const {
        total,
        correct,
        wrong,
        score,
        date
    } = keputusan;

    document.getElementById("finalScore").textContent =
        `${score}/${total}`;

    document.getElementById("correctCount").textContent =
        correct;

    document.getElementById("wrongCount").textContent =
        wrong;

    const resultTitle = document.getElementById("resultTitle");
    const resultSubtitle = document.getElementById("resultSubtitle");
    const resultMessage = document.getElementById("resultMessage");

    if (score === total) {
        resultTitle.textContent = "Excellent!";
        resultSubtitle.textContent = "Perfect Score!";
        resultMessage.textContent =
            "Amazing! You know Malaysia very well!";

    } else if (score >= total * 0.7) {
        resultTitle.textContent = "Great Job!";
        resultSubtitle.textContent = "Well Done!";
        resultMessage.textContent =
            "You have good knowledge of Malaysian destinations!";

    } else if (score >= total * 0.4) {
        resultTitle.textContent = "Good Try!";
        resultSubtitle.textContent = "Keep Exploring!";
        resultMessage.textContent =
            "You are getting there. Keep learning about Malaysia!";

    } else {
        resultTitle.textContent = "Keep Practising!";
        resultSubtitle.textContent = "Don't Give Up!";
        resultMessage.textContent =
            "There are many amazing places to discover!";
    }

    document.getElementById("resultDate").textContent =
        `Completed on: ${new Date(date).toLocaleString()}`;
}


// ======================================
// PLAY AGAIN
// ======================================

document.getElementById("playAgain").addEventListener("click", () => {
    window.location.href = "quiz.html";
});


// ======================================
// BACK TO MENU
// ======================================

document.getElementById("backToMenu").addEventListener("click", () => {
    window.location.href = "menu.html";
});


// INITIALIZE
loadResult();