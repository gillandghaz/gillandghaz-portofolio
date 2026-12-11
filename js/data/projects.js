// Data kartu proyek. Teks disalin persis dari Konten-web.md bagian 4.
// Bagian bertanda "—" di Konten ditulis null (teks) atau [] (daftar), dan tidak ditampilkan.
export const projects = [
    {
        featured: true,
        label: "Proyek Tim",
        title: "Website SRIFOTON 2026",
        meta: "Software Engineer Volunteer, HMIF UNSRI · Agu–Okt 2026",
        description: "Website resmi acara SRIFOTON 2026 milik HMIF UNSRI, dikerjakan bersama tim sekitar 8 orang. Tugas dibagi lewat GitHub Issues, dan setiap perubahan masuk lewat branch dan pull request ke branch dev.",
        role: null,
        contributions: [
            "Pagination tabel dashboard admin (10 data per halaman)",
            "Notifikasi dashboard yang responsif di HP",
            "Mempersingkat durasi animasi timeline",
            "Smooth scroll di halaman Competition, Workshop, dan Seminar",
            "Pembaruan konten: jadwal seminar, batas pendaftaran workshop, label NIM/NIS, dan logo media partner",
        ],
        technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
        demoUrl: "https://srifoton.hmifunsri.com",
        repoUrl: null,
        note: "Repo privat milik HMIF UNSRI",
        image: {
            src: "assets/images/project-srifoton.webp",
            alt: "Halaman utama website SRIFOTON 2026",
            width: 1600,
            height: 900,
        },
    },
];
