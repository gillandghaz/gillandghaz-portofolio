// Titik masuk JavaScript website.
import { initNav } from "./modules/nav.js";
import { initTheme } from "./modules/theme.js";
import { renderProjects } from "./modules/projects.js";
import { projects } from "./data/projects.js";
import { initCopyEmail } from "./modules/copy-email.js";

initNav();
initTheme();
renderProjects(projects);
initCopyEmail();
