import { constants } from "node:fs";
import { copyFile, mkdir, readdir, readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createInterface } from "node:readline/promises";

const root = fileURLToPath(new URL("../", import.meta.url));
const records = path.join(root, "content", "project-data");
const prompt = createInterface({ input: process.stdin, output: process.stdout });
const lines = prompt[Symbol.asyncIterator]();

async function ask(label, fallback = "") {
  const query = `${label}${fallback ? ` [${fallback}]` : ""}: `;
  if (process.stdin.isTTY) return (await prompt.question(query)).trim() || fallback;
  process.stdout.write(query);
  const line = await lines.next();
  if (line.done) throw new Error("Input ended before the project was complete.");
  return line.value.trim() || fallback;
}

async function required(label) {
  const value = await ask(label);
  if (!value) throw new Error(`${label} is required.`);
  return value;
}

const draftSlug = (title) => title.normalize("NFKD").toLowerCase().replace(/[\u0300-\u036f]/g, "")
  .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

async function readImage(input, name) {
  const source = path.resolve(input);
  const extension = path.extname(source).toLowerCase();
  const bytes = await readFile(source);
  const isPng = extension === ".png" && bytes.subarray(0, 8).equals(Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]));
  const isWebp = extension === ".webp" && bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP";
  const isJpeg = [".jpg", ".jpeg"].includes(extension) && bytes[0] === 255 && bytes[1] === 216;
  if (!isPng && !isWebp && !isJpeg) throw new Error("Images must be PNG, WebP or JPEG and match their extension.");
  const alt = await required("Image alt text");
  const size = isPng && bytes.length >= 24
    ? `${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`
    : await required("Image dimensions in pixels (WIDTHxHEIGHT)");
  if (!/^[1-9]\d*x[1-9]\d*$/.test(size)) throw new Error("Use positive pixel dimensions such as 1200x800.");
  const [width, height] = size.split("x").map(Number);
  const caption = await ask("Image caption (optional)");
  return { source, name: `${name}${extension}`, image: { alt, width, height, ...(caption ? { caption } : {}) } };
}

async function createProject() {
  const title = await required("Project title");
  const slug = await ask("Unique slug", draftSlug(title));
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) throw new Error("Use a lowercase slug with words separated by hyphens.");
  const filename = path.join(records, `${slug}.json`);
  const files = (await readdir(records)).filter((file) => file.endsWith(".json"));
  if (files.includes(`${slug}.json`)) throw new Error(`A project with slug '${slug}' already exists.`);

  const github = await required("GitHub repository URL");
  if (!/^https:\/\/github\.com\/[\w.-]+\/[\w.-]+\/?$/.test(github)) throw new Error("Enter an HTTPS URL for the repository root on GitHub.");
  const category = await required("Category");
  const tool = await required("Tools (short label)");
  const summary = await required("Short description");
  const orders = await Promise.all(files.map(async (file) => JSON.parse(await readFile(path.join(records, file), "utf8")).order));
  const order = Number(await ask("Display order", String(Math.max(0, ...orders) + 10)));
  if (!Number.isFinite(order)) throw new Error("Display order must be a finite number.");
  const featured = /^y(es)?$/i.test(await ask("Featured (y/N)"));
  const images = [];
  const cover = await ask("Approved local cover image path (optional)");
  if (cover) images.push(await readImage(cover, "cover"));
  for (let number = 1; ; number++) {
    const input = await ask("Approved gallery image path (blank to finish)");
    if (!input) break;
    images.push(await readImage(input, `gallery-${number}`));
  }
  if (images.length && !/^y(es)?$/i.test(await ask("These images may be redistributed publicly (y/N)"))) {
    throw new Error("Image clearance was not confirmed. No files were written.");
  }

  const project = { slug, title, github, category, tool, summary, order, featured };
  const imageDir = path.join(root, "public", "approved", "projects", slug);
  const copied = [];
  try {
    if (images.length) await mkdir(imageDir, { recursive: true });
    for (const { source, name, image } of images) {
      const destination = path.join(imageDir, name);
      await copyFile(source, destination, constants.COPYFILE_EXCL);
      copied.push(destination);
      const asset = { src: `/approved/projects/${slug}/${name}`, ...image };
      if (name.startsWith("cover.")) project.coverImage = asset;
      else (project.gallery ??= []).push(asset);
    }
    await writeFile(filename, `${JSON.stringify(project, null, 2)}\n`, { flag: "wx" });
  } catch (error) {
    await Promise.allSettled(copied.map((file) => unlink(file)));
    throw error;
  }
  console.log(`\nCreated content/project-data/${slug}.json. Add the case-study details using the template in ADDING_PROJECTS.md.`);
  console.log(`Restart the dev server to preview /projects/${slug}.`);
}

try {
  await createProject();
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
} finally {
  prompt.close();
}
