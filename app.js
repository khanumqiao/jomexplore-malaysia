const loginPanel = document.getElementById("loginPanel");
const registerPanel = document.getElementById("registerPanel");

const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");

const etNama = document.getElementById("etNama");
const etKata = document.getElementById("etKata");

const regNama = document.getElementById("regNama");
const regKata = document.getElementById("regKata");
const regSahkan = document.getElementById("regSahkan");

let bahasaSemasa =
    localStorage.getItem("jomexplore-language") || "en";


// ======================================
// DATABASE INITIALIZATION
// ======================================

const databaseReady = bukaDB();

databaseReady
    .then(() => {
        console.log("JomExplore Malaysia sedia digunakan.");
    })
    .catch(error => {
        console.error("Database gagal dibuka:", error);

        toast(
            bahasaSemasa === "ms"
                ? "Database tidak dapat dibuka."
                : "Database could not be opened."
        );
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
        "active",
        bahasa === "ms"
    );

    document.getElementById("btnEN").classList.toggle(
        "active",
        bahasa === "en"
    );
}


// ======================================
// SWITCH LOGIN / REGISTER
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

loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    await logMasuk();
});


async function logMasuk() {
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

    try {
        await databaseReady;

        const pengguna = semakLogin(nama, kata);

        if (pengguna) {

            sessionStorage.setItem("nama", pengguna.nama);
            sessionStorage.setItem("penggunaId", pengguna.id);

            toast(
                bahasaSemasa === "ms"
                    ? "Log masuk berjaya!"
                    : "Login successful!"
            );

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

    } catch (error) {
        console.error("Login error:", error);

        toast(
            bahasaSemasa === "ms"
                ? "Log masuk tidak berjaya. Sila cuba lagi."
                : "Unable to log in. Please try again."
        );
    }
}


// ======================================
// REGISTER
// ======================================

registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();

    await daftarBaharu();
});


async function daftarBaharu() {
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

    try {
        await databaseReady;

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

    } catch (error) {
        console.error("Registration error:", error);

        toast(
            bahasaSemasa === "ms"
                ? "Pendaftaran tidak berjaya."
                : "Registration failed."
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

changeLanguage(bahasaSemasa);