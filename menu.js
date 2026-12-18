
const namaPengguna = sessionStorage.getItem("nama");

// ======================================
// CHECK LOGIN SESSION
// ======================================

if (!namaPengguna) {
    window.location.href = "index.html";
}

// ======================================
// DISPLAY USERNAME
// ======================================

function paparNamaPengguna() {
    const bahasa = localStorage.getItem("jomexplore-language") || "en";

    const ucapan = bahasa === "ms"
        ? `Hai, ${namaPengguna}!`
        : `Hello, ${namaPengguna}!`;

    document.getElementById("tvSelamat").textContent = ucapan;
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
        "active", bahasa === "ms"
    );

    document.getElementById("btnEN").classList.toggle(
        "active", bahasa === "en"
    );

    paparNamaPengguna();
}

// ======================================
// LOGOUT
// ======================================

document.getElementById("btnKeluar").addEventListener("click", function () {

    const bahasa = localStorage.getItem("jomexplore-language") || "en";

    const tajuk = bahasa === "ms"
        ? "Log Keluar"
        : "Log Out";

    const mesej = bahasa === "ms"
        ? "Adakah anda pasti mahu log keluar?"
        : "Are you sure you want to log out?";

    alertDialog(tajuk, mesej, function () {
        sessionStorage.removeItem("nama");
        window.location.href = "index.html";
    });

});

// ======================================
// START GAME - PLACEHOLDER
// ======================================

document.getElementById("btnMulaKuiz").addEventListener("click", function () {
    const bahasa = localStorage.getItem("jomexplore-language") || "en";

    toast(
        bahasa === "ms"
            ? "Permainan kuiz akan disediakan kemudian."
            : "Quiz game will be available soon."
    );
});

// ======================================
// HOW TO PLAY - PLACEHOLDER
// ======================================

document.getElementById("btnCaraBermain").addEventListener("click", function () {
    const bahasa = localStorage.getItem("jomexplore-language") || "en";

    toast(
        bahasa === "ms"
            ? "Panduan permainan akan disediakan kemudian."
            : "Game instructions will be available soon."
    );
});

// ======================================
// INITIAL LANGUAGE
// ======================================

const bahasaDisimpan =
    localStorage.getItem("jomexplore-language") || "en";

changeLanguage(bahasaDisimpan);
