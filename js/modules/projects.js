// Modul proyek: membuat kartu proyek dari data, memakai <template> di index.html.
// Semua teks diisi lewat textContent (tidak pernah innerHTML), jadi teks data
// selalu tampil sebagai teks biasa dan tidak pernah dijalankan sebagai HTML.

// Menampilkan semua kartu proyek. Dipanggil sekali dari main.js.
export function renderProjects(projects) {
    const list = document.querySelector(".project-list");
    const template = document.querySelector("#project-card-template");

    // Jika ada elemen yang tidak ditemukan: beri peringatan, lalu berhenti.
    if (!list || !template) {
        console.warn("renderProjects: elemen proyek (.project-list atau #project-card-template) tidak ditemukan. Kartu proyek tidak ditampilkan.");
        return;
    }

    for (const project of projects) {
        list.append(createProjectCard(template, project));
    }
}

// Membuat satu kartu dari salinan template.
function createProjectCard(template, project) {
    const item = template.content.firstElementChild.cloneNode(true);
    const card = item.querySelector(".card");

    if (project.featured) {
        item.classList.add("project-list__item--featured");
        card.classList.add("card--featured");
    }

    const image = card.querySelector(".card__image");
    image.src = project.image.src;
    image.alt = project.image.alt;
    image.width = project.image.width;
    image.height = project.image.height;

    fillOrRemove(card.querySelector(".card__label"), project.label);
    fillOrRemove(card.querySelector(".card__title"), project.title);
    fillOrRemove(card.querySelector(".card__meta"), project.meta);
    fillOrRemove(card.querySelector(".card__description"), project.description);
    fillOrRemove(card.querySelector(".card__note"), project.note);

    // "Peran saya:" tetap ada di template; hanya teks sesudahnya yang diisi.
    const role = card.querySelector(".card__role");
    if (project.role) {
        role.querySelector(".card__role-text").textContent = project.role;
    } else {
        role.remove();
    }

    fillListOrRemove(card.querySelector(".card__contributions"), card.querySelector(".card__contribution-list"), project.contributions, null);
    fillListOrRemove(card.querySelector(".tag-list"), card.querySelector(".tag-list"), project.technologies, "tag");

    fillLinkOrRemove(card.querySelector(".card__link--demo"), project.demoUrl, `Lihat demo ${project.title} (tab baru)`);
    fillLinkOrRemove(card.querySelector(".card__link--repo"), project.repoUrl, `Lihat repo ${project.title} (tab baru)`);

    return item;
}

// Mengisi teks elemen, atau menghapus elemennya jika teks tidak ada ("—" di Konten).
function fillOrRemove(element, text) {
    if (text) {
        element.textContent = text;
    } else {
        element.remove();
    }
}

// Mengisi daftar (<ol>/<ul>) dengan satu <li> per teks, atau menghapus penampungnya jika daftar kosong.
function fillListOrRemove(wrapper, list, texts, itemClass) {
    if (texts.length === 0) {
        wrapper.remove();
        return;
    }

    for (const text of texts) {
        const listItem = document.createElement("li");
        listItem.textContent = text;
        if (itemClass) {
            listItem.classList.add(itemClass);
        }
        list.append(listItem);
    }
}

// Mengisi tautan, atau menghapusnya jika alamatnya tidak ada ("—" di Konten).
function fillLinkOrRemove(link, url, label) {
    if (url) {
        link.href = url;
        link.setAttribute("aria-label", label);
    } else {
        link.remove();
    }
}
