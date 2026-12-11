// Modul salin email: tombol "Salin email" di section Kontak.
// Alamat email dibaca dari tautan mailto, jadi alamat hanya ditulis di satu tempat (index.html).

const MESSAGE_SUCCESS = "Email disalin.";
const MESSAGE_FAILURE_PREFIX = "Gagal menyalin. Salin manual: ";

// Jeda sebelum pesan diisi, supaya pembaca layar melihat perubahan dari kosong ke berisi.
const ANNOUNCE_DELAY_MS = 100;

// Menyiapkan tombol salin email. Dipanggil sekali dari main.js.
export function initCopyEmail() {
    const button = document.querySelector(".copy-email__button");
    const status = document.querySelector(".copy-email__status");
    const emailLink = document.querySelector('.contact-list__link[href^="mailto:"]');

    // Jika ada elemen yang tidak ditemukan: beri peringatan, lalu berhenti.
    if (!button || !status || !emailLink) {
        console.warn("initCopyEmail: elemen salin email (.copy-email__button, .copy-email__status, atau tautan mailto) tidak ditemukan. Tombol Salin email tidak aktif.");
        return;
    }

    // Browser tanpa Clipboard API (atau halaman tanpa HTTPS): tombol tetap tersembunyi.
    // Ini bukan kesalahan, jadi tidak perlu peringatan; tautan email tetap bisa dipakai.
    if (!navigator.clipboard) {
        return;
    }

    const email = emailLink.getAttribute("href").replace("mailto:", "");
    button.hidden = false;

    button.addEventListener("click", async () => {
        try {
            await navigator.clipboard.writeText(email);
            announce(status, MESSAGE_SUCCESS);
        } catch {
            announce(status, MESSAGE_FAILURE_PREFIX + email);
        }
    });
}

// Mengosongkan pesan, lalu mengisinya lagi sesudah jeda singkat.
// Tanpa dikosongkan, klik kedua menulis teks yang sama persis, sehingga tidak ada
// perubahan yang bisa diumumkan oleh aria-live.
function announce(status, message) {
    status.textContent = "";
    setTimeout(() => {
        status.textContent = message;
    }, ANNOUNCE_DELAY_MS);
}
