// Modul navigasi: mengatur tombol menu (hamburger) di layar kecil.

// Teks label harus sama persis dengan Konten-web.md bagian 1.
const LABEL_OPEN_MENU = "Buka menu";
const LABEL_CLOSE_MENU = "Tutup menu";

// Harus sama dengan breakpoint di css/style.css.
const DESKTOP_MEDIA_QUERY = "(min-width: 768px)";

// Menyiapkan menu navigasi. Dipanggil sekali dari main.js.
export function initNav() {
    const toggleButton = document.querySelector(".nav-toggle");
    const label = document.querySelector(".nav-toggle__label");
    const menu = document.querySelector(".site-nav");

    // Berhenti jika elemen tidak ditemukan, supaya tidak muncul error.
    if (!toggleButton || !label || !menu) {
        console.warn("initNav: elemen menu (.nav-toggle, .nav--toggle__label, atau .site-nav tidak ditemukan. Menu HP tidak aktif.)");
        return;
    }

    const desktopQuery = window.matchMedia(DESKTOP_MEDIA_QUERY);

    // Satu-satunya tempat yang mengubah keadaan menu.
    function setMenuOpen(isOpen) {
        toggleButton.setAttribute("aria-expanded", String(isOpen));
        label.textContent = isOpen ? LABEL_CLOSE_MENU : LABEL_OPEN_MENU;
        menu.classList.toggle("site-nav--open", isOpen);
    }

    function isMenuOpen() {
        return toggleButton.getAttribute("aria-expanded") === "true";
    }

    // Klik tombol: buka jika tertutup, tutup jika terbuka.
    toggleButton.addEventListener("click", () => {
        setMenuOpen(!isMenuOpen());
    });

    // Klik salah satu link menu: tutup menu.
    menu.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
            setMenuOpen(false);
        }
    });

    // Fokus keluar dari panel ke elemen lain di halaman: tutup menu,
    // supaya elemen yang difokus tidak tertutup panel.
    menu.addEventListener("focusout", (event) => {
        const nextFocus = event.relatedTarget;

        // null: fokus tidak pindah ke elemen di halaman (misalnya klik area kosong
        // atau pindah tab browser). Fokus ke tombol menu atau ke link lain di panel
        // juga tidak menutup menu.
        if (nextFocus === null || nextFocus === toggleButton || menu.contains(nextFocus)) {
            return;
        }

        setMenuOpen(false);
    });

    // Esc saat menu terbuka: tutup menu dan kembalikan fokus ke tombol.
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && isMenuOpen()) {
            setMenuOpen(false);
            toggleButton.focus();
        }
    });

    // Layar melebar melewati breakpoint desktop: tutup menu.
    desktopQuery.addEventListener("change", (event) => {
        if (event.matches) {
            setMenuOpen(false);
        }
    });
}
