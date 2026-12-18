
const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const etNama = document.getElementById("etNama");
const etKata = document.getElementById("etKata");

const regNama = document.getElementById("regNama");
const regKata = document.getElementById("regKata");
const regSahkan = document.getElementById("regSahkan");

let bahasaSemasa = "en";

// ======================================
// DATABASE INITIALIZATION
// ======================================

bukaDB()
    .then(() => {
        console.log("JomExplore Malaysia sedia digunakan.");
    })
    .catch(error => {
        console.error("Database gagal dibuka:", error);
        toast("Database could not be opened.");
    });

// ======================================
// LANGUAGE
// ======================================

function changeLanguage(bahasa) {
    bahasaSemasa = bahasa;

    localStorage.setItem("jomexplore-language", bahasa);

    document.documentElement.lang =
        bahasa === "ms" ? "ms" : "en";

    document.querySelectorAll("[data-en][data-ms]").forEach(element => {
        element.textContent = element.dataset[bahasa];
    });

    document.querySelectorAll(
        "[data-placeholder-en][data-placeholder-ms]"
    ).forEach(element => {
        element.placeholder =
            bahasa === "ms"
                ? element.dataset.placeholderMs
                : element.dataset.placeholderEn;
    });

    document.getElementById("btnBM").classList.toggle(
        "active", bahasa === "ms"
    );

    document.getElementById("btnEN").classList.toggle(
        "active", bahasa === "en"
    );
}

// ======================================
// SWITCH LOGIN / REGISTER FORM
// ======================================

document.getElementById("btnDaftar").addEventListener("click", function (e) {
    e.preventDefault();

    loginPanel.classList.add("hidden");
    registerPanel.classList.remove("hidden");

    registerForm.reset();
});

document.getElementById("btnKembaliLogin").addEventListener("click", function (e) {
    e.preventDefault();

    registerPanel.classList.add("hidden");
    loginPanel.classList.remove("hidden");

    loginForm.reset();
});

// ======================================
// LOGIN
// ======================================

loginForm.addEventListener("submit", function (e) {
    e.preventDefault();
    logMasuk();
});

function logMasuk() {
    const nama = etNama.value.trim();
    const kata = etKata.value;

    if (!nama || !kata) {
        toast(
            bahasaSemasa === "ms"
                ? "Sila isi semua ruangan."
                : "Please fill in all fields."
        );
        return;
    }

    if (semakLogin(nama, kata)) {
        toast(
            bahasaSemasa === "ms"
                ? "Log masuk berjaya!"
                : "Login successful!"
        );

        sessionStorage.setItem("nama", nama);

        setTimeout(() => {
            window.location.href = "menu.html";
        }, 1000);

    } else {
        toast(
            bahasaSemasa === "ms"
                ? "Nama pengguna atau kata laluan salah."
                : "Incorrect username or password."
        );
    }
}

// ======================================
// REGISTER
// ======================================

registerForm.addEventListener("submit", function (e) {
    e.preventDefault();
    daftarBaharu();
});

function daftarBaharu() {
    const nama = regNama.value.trim();
    const kata = regKata.value;
    const sahkan = regSahkan.value;

    if (!nama || !kata || !sahkan) {
        toast(
            bahasaSemasa === "ms"
                ? "Sila lengkapkan semua ruangan."
                : "Please complete all fields."
        );
        return;
    }

    if (kata.length < 4) {
        toast(
            bahasaSemasa === "ms"
                ? "Kata laluan mesti sekurang-kurangnya 4 aksara."
                : "Password must be at least 4 characters."
        );
        return;
    }

    if (kata !== sahkan) {
        toast(
            bahasaSemasa === "ms"
                ? "Kata laluan tidak sepadan."
                : "Passwords do not match."
        );
        return;
    }

    const berjaya = daftar(nama, kata);

    if (berjaya) {
        toast(
            bahasaSemasa === "ms"
                ? "Pendaftaran berjaya!"
                : "Registration successful!"
        );

        registerForm.reset();

        setTimeout(() => {
            registerPanel.classList.add("hidden");
            loginPanel.classList.remove("hidden");

            etNama.value = nama;
            etKata.value = "";
        }, 1200);

    } else {
        toast(
            bahasaSemasa === "ms"
                ? "Nama pengguna telah digunakan."
                : "Username already exists."
        );
    }
}

// ======================================
// SHOW / HIDE PASSWORD
// ======================================

function togglePasswordField(inputId, buttonId) {
    const input = document.getElementById(inputId);
    const button = document.getElementById(buttonId);

    button.addEventListener("click", () => {
        if (input.type === "password") {
            input.type = "text";
            button.textContent = "◎";
        } else {
            input.type = "password";
            button.textContent = "◉";
        }
    });
}

togglePasswordField("etKata", "togglePassword");
togglePasswordField("regKata", "toggleRegPassword");
togglePasswordField("regSahkan", "toggleConfirmPassword");

// ======================================
// INITIAL LANGUAGE
// ======================================

const bahasaDisimpan =
    localStorage.getItem("jomexplore-language") || "en";

changeLanguage(bahasaDisimpan);
