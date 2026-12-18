
const KUNCI_DB = "jomexplore.db";

let db = null;

async function bukaDB() {
    const SQL = await initSqlJs({
        locateFile: file =>
            "https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.17.0/" + file
    });

    const simpanan = localStorage.getItem(KUNCI_DB);

    if (simpanan) {
        db = new SQL.Database(keBait(simpanan));
    } else {
        db = new SQL.Database();

        db.run(`
            CREATE TABLE pengguna (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nama_pengguna TEXT UNIQUE NOT NULL,
                kata_laluan TEXT NOT NULL
            )
        `);

        // Sesi akan datang: tambah jadual tema kuiz.
        simpanDB();
    }

    console.log("Database berjaya dibuka.");
}

function simpanDB() {
    if (!db) return;

    const data = db.export();
    localStorage.setItem(KUNCI_DB, keTeks(data));
}

function daftar(nama, kataLaluan) {
    if (!db) return false;

    try {
        db.run(
            `INSERT INTO pengguna (nama_pengguna, kata_laluan)
             VALUES (?, ?)`,
            [nama, kataLaluan]
        );

        simpanDB();
        return true;

    } catch (error) {
        console.error("Ralat pendaftaran:", error);
        return false;
    }
}

function semakLogin(nama, kataLaluan) {
    if (!db) return false;

    const hasil = db.exec(
        `SELECT id FROM pengguna
         WHERE nama_pengguna = ?
         AND kata_laluan = ?`,
        [nama, kataLaluan]
    );

    return hasil.length > 0 && hasil[0].values.length > 0;
}

function keTeks(bait) {
    let teks = "";

    for (let i = 0; i < bait.length; i++) {
        teks += String.fromCharCode(bait[i]);
    }

    return btoa(teks);
}

function keBait(teks) {
    const binari = atob(teks);
    const bait = new Uint8Array(binari.length);

    for (let i = 0; i < binari.length; i++) {
        bait[i] = binari.charCodeAt(i);
    }

    return bait;
}
