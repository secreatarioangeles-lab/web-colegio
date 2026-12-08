import { mkdir, readFile, writeFile, copyFile } from "node:fs/promises";

const cfg = JSON.parse(await readFile("mantenimiento/config.json", "utf8"));
let html = await readFile("mantenimiento/plantilla.html", "utf8");

const esc = (t = "") =>
  String(t)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const contacto = [];
if (cfg.telefono) {
  const numero = String(cfg.telefono).replace(/[^+\d]/g, "");
  contacto.push(`<a href="tel:${esc(numero)}">📞 ${esc(cfg.telefono)}</a>`);
}
if (cfg.correo) {
  contacto.push(`<a href="mailto:${esc(cfg.correo)}">✉️ ${esc(cfg.correo)}</a>`);
}

html = html
  .replaceAll("{{TITULO}}", esc(cfg.titulo))
  .replaceAll("{{MENSAJE}}", esc(cfg.mensaje))
  .replaceAll("{{REGRESO}}", esc(cfg.regreso))
  .replaceAll("{{CONTACTO}}", contacto.join(""));

await mkdir("mantenimiento/dist", { recursive: true });
await writeFile("mantenimiento/dist/index.html", html);
await writeFile("mantenimiento/dist/404.html", html); // cualquier dirección muestra el aviso
try {
  await copyFile("mantenimiento/favicon.ico", "mantenimiento/dist/favicon.ico");
} catch {
  // sin ícono, la página funciona igual
}
console.log("Página de mantenimiento generada en mantenimiento/dist");