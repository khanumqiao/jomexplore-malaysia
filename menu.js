// ======================================
// CHECK USER SESSION
// ======================================

const namaPengguna = sessionStorage.getItem("nama");

if (!namaPengguna) {
    window.location.href = "index.html";
}


// ======================================
// LANGUAGE
// ======================================

function changeLanguage(bahasa) {
    localStorage.setItem("jomexplore-language", bahasa);

    document.documentElement.lang =
        bahasa === "ms" ? "ms" : "en";

    document.querySelectorAll("[data-en][data-ms]").forEach(element => {
        element.textContent = element.dataset[bahasa];
    });

    document.getElementById("btnBM").classList.toggle(
        "active",
        bahasa === "ms"
    );

    document.getElementById("btnEN").classList.toggle(
        "active",
        bahasa === "en"
    );

    paparNamaPengguna(bahasa);
}


// ======================================
// DISPLAY USERNAME
// ======================================

function paparNamaPengguna(bahasa) {
    const element = document.getElementById("tvSelamat");

    if (!element) return;

    if (bahasa === "ms") {
        element.textContent = `Helo, ${namaPengguna}!`;
    } else {
        element.textContent = `Hello, ${namaPengguna}!`;
    }
}


// ======================================
// START QUIZ
// ======================================

document.getElementById("btnMulaKuiz").addEventListener("click", () => {
    window.location.href = "quiz.html";
});


// ======================================
// HOW TO PLAY
// ======================================

document.getElementById("btnCaraBermain").addEventListener("click", () => {
    window.location.href = "how-to-play.html";
});


// ======================================
// LOGOUT DIALOG
// ======================================

const dialog = document.getElementById("dialog");

const dialogTitle = dialog.querySelector("h3");
const dialogMessage = dialog.querySelector("p");

const btnBatal = dialog.querySelector(".batal");
const btnYa = dialog.querySelector(".ya");


document.getElementById("btnKeluar").addEventListener("click", () => {

    const bahasa =
        localStorage.getItem("jomexplore-language") || "en";

    if (bahasa === "ms") {
        dialogTitle.textContent = "Log Keluar?";
        dialogMessage.textContent =
            "Adakah anda pasti ingin log keluar?";

        btnBatal.textContent = "Batal";
        btnYa.textContent = "Ya";

    } else {
        dialogTitle.textContent = "Log Out?";
        dialogMessage.textContent =
            "Are you sure you want to log out?";

        btnBatal.textContent = "Cancel";
        btnYa.textContent = "Yes";
    }

    dialog.showModal();
});


// Cancel logout
btnBatal.addEventListener("click", () => {
    dialog.close();
});


// Confirm logout
btnYa.addEventListener("click", () => {

    sessionStorage.removeItem("nama");
    sessionStorage.removeItem("penggunaId");

    dialog.close();

    window.location.href = "index.html";
});


// ======================================
// INITIAL LANGUAGE
// ======================================

const bahasaDisimpan =
    localStorage.getItem("jomexplore-language") || "en";

changeLanguage(bahasaDisimpan);