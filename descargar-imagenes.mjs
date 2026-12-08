import { mkdir, writeFile } from "node:fs/promises";

const BASE =
  "https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1600,fit=crop/A3Q2q63r7eFRll0J/";

const imagenes = [
  ["portada-Y4LDNXLEaXtb5Kon.jpg", "portada.jpg"],
  ["logo-n9Pq70G6hYRrh8wU.png", "logo.png"],
  ["492847958_1189248496545843_7789466125267488517_n-C7na13M7FukijOuR.jpg", "foto01.jpg"],
  ["475250341_1115160890621271_8990537276019019299_n-2jF0rM7q0DUftn1c.png", "foto02.png"],
  ["35-aa--os-msMVh0lTFdj1WrKh.jpg", "foto03.jpg"],
  ["540414944_18162689905370153_3778677991514184118_n-yh5SvXixBQuvlB2e.jpg", "foto04.jpg"],
  ["475497828_9938006072893488_9164450872140419002_n-7trlQS07UhyJUE7E.jpg", "foto05.jpg"],
  ["486757880_1162139879256705_5923166825360156285_n-qTgziQ69xYL2moya.jpg", "foto06.jpg"],
  ["487365152_1162932755844084_3399557205229289299_n-Ou34oo3RzHihIwZY.jpg", "foto07.jpg"],
  ["490233129_1178183034319056_7143781186908612017_n-vYfwlIWQbxtSnilv.jpg", "foto08.jpg"],
  ["487503630_1168712148599478_4967982623688158619_n-SEx7qZkL4nyVwvpP.jpg", "foto09.jpg"],
  ["482353696_1149363167201043_531969077140157590_n-5frMAF0S8Cg5Az1e.jpg", "foto10.jpg"],
  ["488536449_1178183250985701_8406465126372335046_n-DvjhnCZG1E8sQFHA.jpg", "foto11.jpg"],
];

const VIDEO =
  "https://videos.pexels.com/video-files/7945684/7945684-hd_1920_1080_25fps.mp4";

async function bajar(url, destino) {
  const res = await fetch(url, {
    headers: { Accept: "image/jpeg,image/png,*/*;q=0.5", "User-Agent": "Mozilla/5.0" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const datos = Buffer.from(await res.arrayBuffer());
  await writeFile(destino, datos);
  return `${Math.round(datos.length / 1024)} KB, ${res.headers.get("content-type")}`;
}

await mkdir("public/images/colegio", { recursive: true });
await mkdir("public/video", { recursive: true });

for (const [origen, nombre] of imagenes) {
  try {
    const info = await bajar(BASE + origen, `public/images/colegio/${nombre}`);
    console.log("OK    ", nombre, info);
  } catch (e) {
    console.log("FALLÓ ", nombre, e.message);
  }
}

try {
  const info = await bajar(VIDEO, "public/video/hero.mp4");
  console.log("OK    ", "video/hero.mp4", info);
} catch (e) {
  console.log("FALLÓ ", "video/hero.mp4", e.message);
}