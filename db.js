const KUNCI_DB = "jomexplore.db";

let db = null;
let databasePromise = null;


// ======================================
// DATABASE INITIALIZATION
// ======================================

async function bukaDB() {
    if (db) return db;
    if (databasePromise) return databasePromise;

    databasePromise = (async () => {
        const SQL = await initSqlJs({
            locateFile: file =>
                `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.17.0/${file}`
        });

        const dataSediaAda = localStorage.getItem(KUNCI_DB);

        if (dataSediaAda) {
            db = new SQL.Database(keBait(dataSediaAda));
        } else {
            db = new SQL.Database();
        }

        db.run(`
            CREATE TABLE IF NOT EXISTS pengguna (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                nama_pengguna TEXT NOT NULL UNIQUE,
                kata_laluan TEXT NOT NULL
            );
        `);

        db.run(`
            CREATE TABLE IF NOT EXISTS skor_kuiz (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                pengguna_id INTEGER NOT NULL,
                jumlah_soalan INTEGER NOT NULL,
                jawapan_betul INTEGER NOT NULL,
                jawapan_salah INTEGER NOT NULL,
                jumlah_markah INTEGER NOT NULL,
                tarikh_masa TEXT NOT NULL,
                FOREIGN KEY (pengguna_id)
                    REFERENCES pengguna(id)
            );
        `);

        simpanDB();

        return db;
    })();

    try {
        return await databasePromise;
    } catch (error) {
        databasePromise = null;
        db = null;
        throw error;
    }
}


// ======================================
// SAVE DATABASE
// ======================================

function simpanDB() {
    if (!db) return;

    const data = db.export();

    localStorage.setItem(
        KUNCI_DB,
        keTeks(data)
    );
}


// ======================================
// REGISTER USER
// ======================================

function daftar(nama, kataLaluan) {
    try {
        const statement = db.prepare(`
            INSERT INTO pengguna (
                nama_pengguna,
                kata_laluan
            )
            VALUES (?, ?)
        `);

        statement.run([nama, kataLaluan]);
        statement.free();

        simpanDB();

        return true;

    } catch (error) {
        console.error("Registration error:", error);
        return false;
    }
}


// ======================================
// LOGIN USER
// ======================================

function semakLogin(nama, kataLaluan) {
    const statement = db.prepare(`
        SELECT id, nama_pengguna
        FROM pengguna
        WHERE nama_pengguna = ?
        AND kata_laluan = ?
    `);

    statement.bind([nama, kataLaluan]);

    let pengguna = null;

    if (statement.step()) {
        const rekod = statement.getAsObject();

        pengguna = {
            id: rekod.id,
            nama: rekod.nama_pengguna
        };
    }

    statement.free();

    return pengguna;
}


// ======================================
// SAVE QUIZ SCORE
// ======================================

function simpanSkor(
    penggunaId,
    jumlahSoalan,
    jawapanBetul,
    jawapanSalah
) {
    try {
        const statement = db.prepare(`
            INSERT INTO skor_kuiz (
                pengguna_id,
                jumlah_soalan,
                jawapan_betul,
                jawapan_salah,
                jumlah_markah,
                tarikh_masa
            )
            VALUES (?, ?, ?, ?, ?, ?)
        `);

        statement.run([
            penggunaId,
            jumlahSoalan,
            jawapanBetul,
            jawapanSalah,
            jawapanBetul,
            new Date().toISOString()
        ]);

        statement.free();

        simpanDB();

        return true;

    } catch (error) {
        console.error("Score saving error:", error);
        return false;
    }
}


// ======================================
// GET LATEST QUIZ RESULT
// ======================================

function dapatkanKeputusanTerakhir(penggunaId) {
    const statement = db.prepare(`
        SELECT
            jumlah_soalan,
            jawapan_betul,
            jawapan_salah,
            jumlah_markah,
            tarikh_masa
        FROM skor_kuiz
        WHERE pengguna_id = ?
        ORDER BY id DESC
        LIMIT 1
    `);

    statement.bind([penggunaId]);

    let keputusan = null;

    if (statement.step()) {
        const rekod = statement.getAsObject();

        keputusan = {
            total: rekod.jumlah_soalan,
            correct: rekod.jawapan_betul,
            wrong: rekod.jawapan_salah,
            score: rekod.jumlah_markah,
            date: rekod.tarikh_masa
        };
    }

    statement.free();

    return keputusan;
}


// ======================================
// GET QUIZ HISTORY
// ======================================

function dapatkanSejarahKuiz(penggunaId) {
    const statement = db.prepare(`
        SELECT
            jumlah_soalan,
            jawapan_betul,
            jawapan_salah,
            jumlah_markah,
            tarikh_masa
        FROM skor_kuiz
        WHERE pengguna_id = ?
        ORDER BY id DESC
    `);

    statement.bind([penggunaId]);

    const sejarah = [];

    while (statement.step()) {
        const rekod = statement.getAsObject();

        sejarah.push({
            total: rekod.jumlah_soalan,
            correct: rekod.jawapan_betul,
            wrong: rekod.jawapan_salah,
            score: rekod.jumlah_markah,
            date: rekod.tarikh_masa
        });
    }

    statement.free();

    return sejarah;
}


// ======================================
// CONVERT DATABASE DATA
// ======================================

function keTeks(bait) {
    let binari = "";

    for (let i = 0; i < bait.length; i++) {
        binari += String.fromCharCode(bait[i]);
    }

    return btoa(binari);
}


function keBait(teks) {
    const binari = atob(teks);
    const bait = new Uint8Array(binari.length);

    for (let i = 0; i < binari.length; i++) {
        bait[i] = binari.charCodeAt(i);
    }

    return bait;
}