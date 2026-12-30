
/* ==========================================
   JOMEXPLORE MALAYSIA
   QUIZ SYSTEM - 10 QUESTIONS
   6 OBJECTIVE + 4 TYPING
========================================== */

// ==========================================
// 1. QUIZ QUESTIONS
// ==========================================

const soalanKuiz = [

    // ======================================
    // OBJECTIVE QUESTIONS (1 - 6)
    // ======================================

    {
        jenis: "objektif",
        gambar: "assets/petronas.jpg",

        soalan: {
            en: "Which famous twin towers are located in Kuala Lumpur?",
            ms: "Menara berkembar terkenal yang manakah terletak di Kuala Lumpur?"
        },

        pilihan: {
            en: [
                "KL Tower",
                "Petronas Twin Towers",
                "Merdeka 118",
                "Komtar Tower"
            ],

            ms: [
                "Menara KL",
                "Menara Berkembar Petronas",
                "Merdeka 118",
                "Menara Komtar"
            ]
        },

        jawapan: 1
    },

    {
        jenis: "objektif",
        gambar: "assets/a-famosa.jpg",

        soalan: {
            en: "Where can you find the famous historical fortress, A Famosa?",
            ms: "Di manakah terletaknya kubu bersejarah terkenal, A Famosa?"
        },

        pilihan: {
            en: [
                "Johor",
                "Melaka",
                "Perak",
                "Kedah"
            ],

            ms: [
                "Johor",
                "Melaka",
                "Perak",
                "Kedah"
            ]
        },

        jawapan: 1
    },

    {
        jenis: "objektif",
        gambar: "assets/masjid-kristal.jpg",

        soalan: {
            en: "Which mosque is famous for its beautiful crystal-like architecture?",
            ms: "Masjid manakah yang terkenal dengan seni bina seperti kristal?"
        },

        pilihan: {
            en: [
                "Putra Mosque",
                "National Mosque",
                "Crystal Mosque",
                "Sultan Salahuddin Mosque"
            ],

            ms: [
                "Masjid Putra",
                "Masjid Negara",
                "Masjid Kristal",
                "Masjid Sultan Salahuddin"
            ]
        },

        jawapan: 2
    },

    {
        jenis: "objektif",
        gambar: "assets/kinabalu.jpg",

        soalan: {
            en: "Which is the highest mountain in Malaysia?",
            ms: "Apakah gunung tertinggi di Malaysia?"
        },

        pilihan: {
            en: [
                "Mount Tahan",
                "Mount Jerai",
                "Mount Kinabalu",
                "Mount Ledang"
            ],

            ms: [
                "Gunung Tahan",
                "Gunung Jerai",
                "Gunung Kinabalu",
                "Gunung Ledang"
            ]
        },

        jawapan: 2
    },

    {
        jenis: "objektif",
        gambar: "assets/redang.jpg",

        soalan: {
            en: "Which island is famous for its beautiful beaches in Terengganu?",
            ms: "Pulau manakah yang terkenal dengan pantai yang cantik di Terengganu?"
        },

        pilihan: {
            en: [
                "Langkawi Island",
                "Redang Island",
                "Tioman Island",
                "Pangkor Island"
            ],

            ms: [
                "Pulau Langkawi",
                "Pulau Redang",
                "Pulau Tioman",
                "Pulau Pangkor"
            ]
        },

        jawapan: 1
    },

    {
        jenis: "objektif",
        gambar: "assets/georgetown.jpg",

        soalan: {
            en: "Which Malaysian city is recognised as a UNESCO World Heritage Site?",
            ms: "Bandar manakah di Malaysia yang diiktiraf sebagai Tapak Warisan Dunia UNESCO?"
        },

        pilihan: {
            en: [
                "Kuantan",
                "George Town",
                "Kota Bharu",
                "Seremban"
            ],

            ms: [
                "Kuantan",
                "George Town",
                "Kota Bharu",
                "Seremban"
            ]
        },

        jawapan: 1
    },

    // ======================================
    // TYPING QUESTIONS (7 - 10)
    // ======================================

    {
        jenis: "menaip",
        gambar: "assets/langkawi.jpg",

        soalan: {
            en: "Which duty-free island is a famous holiday destination in Kedah?",
            ms: "Apakah nama pulau bebas cukai yang terkenal sebagai destinasi percutian di Kedah?"
        },

        jawapanDiterima: [
            "langkawi",
            "pulau langkawi"
        ]
    },

    {
        jenis: "menaip",
        gambar: "assets/batu-caves.jpg",

        soalan: {
            en: "What is the name of the famous limestone cave with a statue of Lord Murugan in Selangor?",
            ms: "Apakah nama gua batu kapur terkenal yang mempunyai patung Dewa Murugan di Selangor?"
        },

        jawapanDiterima: [
            "batu caves",
            "batu cave",
            "gua batu caves"
        ]
    },

    {
        jenis: "menaip",
        gambar: "assets/kl-tower.jpg",

        soalan: {
            en: "What is the name of the famous landmark tower in Kuala Lumpur, also known as KL Tower?",
            ms: "Apakah nama menara mercu tanda terkenal di Kuala Lumpur yang juga dikenali sebagai KL Tower?"
        },

        jawapanDiterima: [
            "menara kuala lumpur",
            "kl tower",
            "menara kl"
        ]
    },

    {
        jenis: "menaip",
        gambar: "assets/stadthuys.jpg",

        soalan: {
            en: "What is the name of the famous red historical building in Melaka, known as Stadthuys?",
            ms: "Apakah nama bangunan bersejarah berwarna merah yang terkenal di Melaka dan dikenali sebagai Stadthuys?"
        },

        jawapanDiterima: [
            "stadthuys",
            "bangunan stadthuys"
        ]
    }

];

// ==========================================
// 2. QUIZ VARIABLES
// ==========================================

let nomborSoalan = 0;
let skor = 0;
let jumlahBetul = 0;
let jumlahSalah = 0;
let sudahJawab = false;

const bahasa =
    localStorage.getItem("jomexplore-language") || "en";

const jumlahSoalan = soalanKuiz.length;

// ==========================================
// 3. GET HTML ELEMENTS
// ==========================================

const elemenNombor =
    document.getElementById("questionNumber");

const elemenSkor =
    document.getElementById("scoreDisplay");

const elemenProgress =
    document.getElementById("progressBar");

const elemenSoalan =
    document.getElementById("questionTitle");

const elemenVisual =
    document.getElementById("destinationVisual");

const elemenPilihan =
    document.getElementById("answerOptions");

const elemenFeedback =
    document.getElementById("feedbackMessage");

const butangSeterusnya =
    document.getElementById("nextButton");

// ==========================================
// 4. DISPLAY QUESTION
// ==========================================

function paparSoalan() {

    sudahJawab = false;

    const data = soalanKuiz[nomborSoalan];

    // Question number
    elemenNombor.textContent =
        bahasa === "ms"
            ? `Soalan ${nomborSoalan + 1} daripada ${jumlahSoalan}`
            : `Question ${nomborSoalan + 1} of ${jumlahSoalan}`;

    // Score
    elemenSkor.textContent = skor;

    // Progress bar
    elemenProgress.style.width =
        `${(nomborSoalan / jumlahSoalan) * 100}%`;

    // Question text
    elemenSoalan.textContent = data.soalan[bahasa];

    // Real destination image
    elemenVisual.innerHTML = "";

    const gambar = document.createElement("img");

    gambar.src = data.gambar;

    gambar.alt = "Malaysian tourist destination";

    gambar.className = "quiz-destination-image";

    gambar.onerror = function () {

        elemenVisual.innerHTML = `
            <p style="color:#777;">
                Image not found
            </p>
        `;

    };

    elemenVisual.appendChild(gambar);

    // Clear previous answers and feedback
    elemenPilihan.innerHTML = "";

    elemenFeedback.textContent = "";

    // Disable next button until answered
    butangSeterusnya.disabled = true;

    // Display question according to type
    if (data.jenis === "objektif") {

        paparPilihanObjektif(data);

    } else {

        paparSoalanMenaip(data);

    }

}

// ==========================================
// 5. OBJECTIVE QUESTION
// ==========================================

function paparPilihanObjektif(data) {

    data.pilihan[bahasa].forEach((pilihan, index) => {

        const butang = document.createElement("button");

        butang.type = "button";

        butang.className = "answer-option";

        butang.textContent = pilihan;

        butang.addEventListener("click", () => {

            semakJawapanObjektif(index, butang);

        });

        elemenPilihan.appendChild(butang);

    });

}

// ==========================================
// 6. CHECK OBJECTIVE ANSWER
// ==========================================

function semakJawapanObjektif(index, butangDipilih) {

    if (sudahJawab) return;

    sudahJawab = true;

    const data = soalanKuiz[nomborSoalan];

    const semuaButang =
        elemenPilihan.querySelectorAll(".answer-option");

    semuaButang.forEach((butang, i) => {

        butang.disabled = true;

        if (i === data.jawapan) {

            butang.classList.add("correct");

        }

    });

    if (index === data.jawapan) {

        skor++;

        jumlahBetul++;

        elemenFeedback.textContent =
            bahasa === "ms"
                ? "Betul! Tahniah! 🎉"
                : "Correct! Well done! 🎉";

    } else {

        jumlahSalah++;

        butangDipilih.classList.add("wrong");

        elemenFeedback.textContent =
            bahasa === "ms"
                ? "Jawapan kurang tepat. Cuba lagi! 💪"
                : "Incorrect answer. Keep trying! 💪";

    }

    kemasKiniSkor();

    butangSeterusnya.disabled = false;

}

// ==========================================
// 7. TYPING QUESTION
// ==========================================

function paparSoalanMenaip(data) {

    const bekas = document.createElement("div");

    bekas.className = "typing-answer-container";

    const input = document.createElement("input");

    input.type = "text";

    input.id = "typingAnswer";

    input.className = "typing-answer-input";

    input.placeholder =
        bahasa === "ms"
            ? "Taip jawapan anda di sini..."
            : "Type your answer here...";

    input.autocomplete = "off";

    const butangSemak = document.createElement("button");

    butangSemak.type = "button";

    butangSemak.className = "answer-option";

    butangSemak.textContent =
        bahasa === "ms"
            ? "Hantar Jawapan"
            : "Submit Answer";

    butangSemak.addEventListener("click", () => {

        semakJawapanMenaip(input);

    });

    input.addEventListener("keydown", (event) => {

        if (event.key === "Enter") {

            semakJawapanMenaip(input);

        }

    });

    bekas.appendChild(input);

    bekas.appendChild(butangSemak);

    elemenPilihan.appendChild(bekas);

    input.focus();

}

// ==========================================
// 8. CLEAN TYPING ANSWER
// ==========================================

function bersihkanJawapan(teks) {

    return teks
        .toLowerCase()
        .trim()
        .replace(/[.,!?]/g, "")
        .replace(/\s+/g, " ");

}

// ==========================================
// 9. CHECK TYPING ANSWER
// ==========================================

function semakJawapanMenaip(input) {

    if (sudahJawab) return;

    const jawapanPengguna =
        bersihkanJawapan(input.value);

    if (!jawapanPengguna) {

        elemenFeedback.textContent =
            bahasa === "ms"
                ? "Sila taip jawapan terlebih dahulu."
                : "Please enter your answer first.";

        return;

    }

    sudahJawab = true;

    const data = soalanKuiz[nomborSoalan];

    const jawapanBetul =
        data.jawapanDiterima.some(jawapan => {

            return bersihkanJawapan(jawapan) === jawapanPengguna;

        });

    input.disabled = true;

    const butangSemak =
        elemenPilihan.querySelector("button");

    if (butangSemak) {

        butangSemak.disabled = true;

    }

    if (jawapanBetul) {

        skor++;

        jumlahBetul++;

        elemenFeedback.textContent =
            bahasa === "ms"
                ? "Betul! Jawapan anda tepat! 🎉"
                : "Correct! Great answer! 🎉";

    } else {

        jumlahSalah++;

        elemenFeedback.textContent =
            bahasa === "ms"
                ? `Jawapan kurang tepat. Jawapan yang betul ialah: ${data.jawapanDiterima[0]}`
                : `Incorrect. The correct answer is: ${data.jawapanDiterima[0]}`;

    }

    kemasKiniSkor();

    butangSeterusnya.disabled = false;

}

// ==========================================
// 10. UPDATE SCORE
// ==========================================

function kemasKiniSkor() {

    elemenSkor.textContent = skor;

}

// ==========================================
// 11. NEXT QUESTION
// ==========================================

butangSeterusnya.addEventListener("click", () => {

    if (!sudahJawab) return;

    nomborSoalan++;

    if (nomborSoalan < jumlahSoalan) {

        paparSoalan();

    } else {

        finishQuiz();

    }

});

// ==========================================
// 12. FINISH QUIZ
// ==========================================

async function finishQuiz() {

    elemenProgress.style.width = "100%";

    const penggunaId =
        sessionStorage.getItem("penggunaId");

    try {

        await bukaDB();

        await simpanSkor(
            Number(penggunaId),
            jumlahSoalan,
            jumlahBetul,
            jumlahSalah,
            skor
        );

        window.location.href = "result.html";

    } catch (error) {

        console.error(
            "Failed to save quiz result:",
            error
        );

        alert(
            bahasa === "ms"
                ? "Keputusan gagal disimpan. Sila cuba lagi."
                : "Unable to save your result. Please try again."
        );

    }

}

// ==========================================
// 13. CHECK LOGIN
// ==========================================

if (!sessionStorage.getItem("penggunaId")) {

    window.location.href = "index.html";

} else {

    paparSoalan();

}
