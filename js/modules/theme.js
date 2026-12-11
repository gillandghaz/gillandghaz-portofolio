// Modul tema: tombol ganti mode terang/gelap di header.
// Tema awal sudah dipasang oleh script di <head>; modul ini hanya menangani tombol.

const STORAGE_KEY = "theme";
const LABEL_TO_DARK = "Aktifkan mode gelap";
const LABEL_TO_LIGHT = "Aktifkan mode terang";

// Menyiapkan tombol tema. Dipanggil sekali dari main.js.
export function initTheme() {
    const root = document.documentElement;
    const button = document.querySelector(".theme-toggle");
    const label = document.querySelector(".theme-toggle__label");

    // Jika ada elemen yang tidak ditemukan: beri peringatan, lalu berhenti.
    if (!button || !label) {
        console.warn("initTheme: elemen tema (.theme-toggle atau .theme-toggle__label) tidak ditemukan. Tombol ganti tema tidak aktif.");
        return;
    }

    // Satu-satunya tempat yang mengubah tema dan label tombol.
    // Label berupa aksi: menyebut tema tujuan, bukan tema yang sedang aktif.
    function applyTheme(theme) {
        root.dataset.theme = theme;
        label.textContent = theme === "dark" ? LABEL_TO_LIGHT : LABEL_TO_DARK;
    }

    applyTheme(root.dataset.theme === "dark" ? "dark" : "light");
    button.hidden = false;

    button.addEventListener("click", () => {
        const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
        applyTheme(nextTheme);

        try {
            localStorage.setItem(STORAGE_KEY, nextTheme);
        } catch {
            // localStorage diblokir: tema tetap berganti, hanya tidak diingat saat halaman dimuat ulang.
        }
    });
}
