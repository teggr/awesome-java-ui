import assert from "node:assert/strict";
import { readdir, readFile, stat } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const site = new URL("_site/", root);
const read = (path) => readFile(new URL(path, site), "utf8");
const projects = (await readdir(root))
  .filter((file) => file.endsWith(".md") && file !== "README.md")
  .map((file) => file.replace(/\.md$/, ".html"));

test("Pagefind indexes exactly the project-page count", async () => {
  const entry = JSON.parse(await read("pagefind/pagefind-entry.json"));
  const pkg = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
  assert.equal(entry.version, pkg.devDependencies.pagefind);
  assert.equal(entry.languages.en.page_count, projects.length);
});

test("project content is indexed, while catalogue, fragments and tags are not", async () => {
  for (const file of await readdir(site)) {
    if (!file.endsWith(".html")) continue;
    const html = await read(file);
    assert.equal(html.includes("data-pagefind-body"), projects.includes(file), file);
    if (projects.includes(file)) {
      assert.match(html, /<h1 data-pagefind-meta="title">/, file);
      assert.match(html, /<img src="[^"]+" alt="[^"]+" data-pagefind-meta="thumbnail:[^"]+"/, file);
      assert.match(html, /data-pagefind-ignore/, file);
      assert.match(html, /Status/, file);
      assert.match(html, /Java/, file);
    }
  }
});

test("analytics tracker is opt-in and rendered once on complete pages", async () => {
  const fragments = new Set(["grid-alphabetical.html", "grid-by-date.html", "grid-by-tag.html"]);
  let trackerPages = 0;
  let completePages = 0;
  let siteId = null;

  for (const file of await readdir(site)) {
    if (!file.endsWith(".html") || fragments.has(file)) continue;
    completePages++;
    const html = await read(file);
    const trackers = html.match(/https:\/\/analytics\.rebelcraft\.dev\/tracker\.js/g) ?? [];
    assert.doesNotMatch(html, /posthog/i, file);

    if (trackers.length > 0) {
      assert.equal(trackers.length, 1, file);
      const match = html.match(/data-site="([^"]+)"/);
      assert.ok(match, file);
      siteId ??= match[1];
      assert.equal(match[1], siteId, file);
      trackerPages++;
    }
  }

  assert.ok(trackerPages === 0 || trackerPages === completePages);
});

test("homepage uses the catalogue for category and featured discovery", async () => {
  const html = await read("index.html");
  assert.ok(html.includes('class="hero-section"'), "missing hero-section");
  for (const section of ["category-section", "featured-section", "catalogue-section", "about-section"]) {
    assert.ok(html.includes(`id="${section}"`), `missing ${section}`);
  }
  assert.ok(html.indexOf('class="hero-section"') < html.indexOf('id="category-section"'));
  assert.ok(html.indexOf('id="category-section"') < html.indexOf('id="featured-section"'));
  assert.ok(html.indexOf('id="featured-section"') < html.indexOf('id="catalogue-section"'));
  assert.equal((html.match(/<article class="project-card">/g) ?? []).length, projects.length + 5);
  for (const tag of ["desktop-ui", "web-ui", "mobile-ui", "terminal-ui"]) {
    assert.match(html, new RegExp(`href="tag-${tag}\\.html"`));
  }
  assert.match(html, /href="https:\/\/github\.com\/teggr\/awesome-java-ui"/);
});

test("project pages preserve official destinations, metadata and shared navigation", async () => {
  const html = await read("javafx.html");
  assert.match(html, /class="site-header"/);
  assert.match(html, /class="project-overview"/);
  assert.match(html, /class="project-hero-image"/);
  assert.match(html, /href="https:\/\/openjfx\.io\/"/);
  assert.match(html, /class="project-fact"/);
  assert.match(html, /class="project-copy"/);
  assert.match(html, /id="code-example"/);
});

test("Swing-Tree links to its current Codeberg project and releases", async () => {
  const markdown = await readFile(new URL("swing-tree.md", root), "utf8");
  const html = await read("swing-tree.html");
  assert.match(markdown, /^learnMoreText: Swing-Tree Codeberg$/m);
  assert.match(markdown, /^learnMoreHref: https:\/\/codeberg\.org\/globaltcad\/swing-tree$/m);
  assert.match(markdown, /^lastRelease: 1\.1\.2 \(November 2026\)$/m);
  assert.match(markdown, /^lastReleaseHref: https:\/\/codeberg\.org\/globaltcad\/swing-tree\/releases$/m);
  assert.match(html, /href="https:\/\/codeberg\.org\/globaltcad\/swing-tree"[^>]*>\s*Swing-Tree Codeberg\b/);
  assert.match(html, /href="https:\/\/codeberg\.org\/globaltcad\/swing-tree\/releases"[^>]*>\s*1\.1\.2 \(November 2026\)\s*<\/a>/);
  assert.doesNotMatch(html, /https:\/\/github\.com\/globaltcad\/swing-tree/);
});

test("Vitra is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("vitra.md", root), "utf8");
  const html = await read("vitra.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/skinning-javafx-applications\.netlify\.app\/#vitra$/m);
  assert.match(markdown, /^image: images\/ui-vitra\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-vitra\.png"/);
  assert.ok((await stat(new URL("images/ui-vitra.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-vitra.png", root))).size > 0);
});

test("MobileFX is included with its local image and thumbnail", async () => {
  const markdown = await readFile(new URL("mobilefx.md", root), "utf8");
  const html = await read("mobilefx.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/github\.com\/HebiRobotics\/mobilefx$/m);
  assert.match(markdown, /^lastRelease: Unreleased \(0\.1\.0 planned\)$/m);
  assert.match(markdown, /^image: images\/ui-mobilefx\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-mobilefx\.png"/);
  assert.ok((await stat(new URL("images/ui-mobilefx.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-mobilefx.png", root))).size > 0);
});

test("DomUI is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("domui.md", root), "utf8");
  const html = await read("domui.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/domui\.org\/$/m);
  assert.match(markdown, /^javaVersion: 21\+$/m);
  assert.match(markdown, /^image: images\/ui-domui\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-domui\.png"/);
  assert.ok((await stat(new URL("images/ui-domui.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-domui.png", root))).size > 0);
});

test("ModernUI is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("modernui.md", root), "utf8");
  const html = await read("modernui.html");
  assert.match(markdown, /^lastRelease: v3\.13\.0 \(June 2026\)$/m);
  assert.match(markdown, /^image: images\/ui-modernui\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-modernui\.png"/);
  assert.ok((await stat(new URL("images/ui-modernui.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-modernui.png", root))).size > 0);
});

test("Shadleaf is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("shadleaf.md", root), "utf8");
  const html = await read("shadleaf.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/shadleaf\.dev$/m);
  assert.match(markdown, /^lastRelease: 1\.2\.0$/m);
  assert.match(markdown, /shadleaf-spring-boot-starter:1\.2\.0/);
  assert.match(markdown, /^image: images\/ui-shadleaf\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-shadleaf\.png"/);
  assert.ok((await stat(new URL("images/ui-shadleaf.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-shadleaf.png", root))).size > 0);
});

test("jr is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("jr.md", root), "utf8");
  const html = await read("jr.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/jarrunner\.github\.io\/$/m);
  assert.match(markdown, /^image: images\/ui-jr\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-jr\.png"/);
  assert.ok((await stat(new URL("images/ui-jr.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-jr.png", root))).size > 0);
});

test("jfx2web is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("jfx2web.md", root), "utf8");
  const html = await read("jfx2web.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/jfx2web\.github\.io\/$/m);
  assert.match(markdown, /^lastRelease: 0\.1-SNAPSHOT \(no release yet\)$/m);
  assert.match(markdown, /^image: images\/ui-jfx2web\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-jfx2web\.png"/);
  assert.ok((await stat(new URL("images/ui-jfx2web.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-jfx2web.png", root))).size > 0);
});

test("Harmonia is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("harmonia.md", root), "utf8");
  const html = await read("harmonia.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/github\.com\/marccollin\/harmonia$/m);
  assert.match(markdown, /^lastRelease: v0\.6\.0 \(December 2026\)$/m);
  assert.match(markdown, /^image: images\/ui-harmonia\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-harmonia\.png"/);
  assert.ok((await stat(new URL("images/ui-harmonia.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-harmonia.png", root))).size > 0);
});

test("Megalodonte is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("megalodonte.md", root), "utf8");
  const html = await read("megalodonte.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/github\.com\/eliezer-dev-software-enginner\/megalodonte-base-desktop$/m);
  assert.match(markdown, /^lastRelease: 0\.0\.4$/m);
  assert.match(markdown, /^image: images\/ui-megalodonte\.png$/m);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-megalodonte\.png"/);
  assert.ok((await stat(new URL("images/ui-megalodonte.png", root))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-megalodonte.png", root))).size > 0);
});

test("Goldberry is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("goldberry.md", root), "utf8");
  const html = await read("goldberry.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/github\.com\/DigitalSmile\/goldberry$/m);
  assert.match(markdown, /^javaVersion: 25\+$/m);
  assert.match(markdown, /^lastRelease: 2026\.3 \(November 2026\)$/m);
  assert.match(markdown, /^lastReleaseHref: https:\/\/github\.com\/DigitalSmile\/goldberry\/releases\/tag\/v2026\.3$/m);
  assert.match(markdown, /^image: images\/ui-goldberry\.png$/m);
  assert.match(html, /id="code-example"/);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-goldberry\.png"/);
  assert.match(await read("index.html"), /href="goldberry\.html"/);
  for (const [image, width, height] of [
    ["ui-goldberry.png", 1280, 800],
    ["thumbnail-goldberry.png", 864, 540],
  ]) {
    const png = await readFile(new URL(`images/${image}`, root));
    assert.equal(png.subarray(0, 8).toString("hex"), "89504e470d0a1a0a");
    assert.equal(png.readUInt32BE(16), width);
    assert.equal(png.readUInt32BE(20), height);
    assert.ok((await stat(new URL(`images/${image}`, site))).size > 0);
  }
});

test("tag pages use the shared directory layout and show accurate result counts", async () => {
  const html = await read("tag-terminal-ui.html");
  assert.match(html, /<main id="main-content" class="tag-page">/);
  assert.match(html, /href="index\.html#browse-section" class="back-link"/);
  assert.match(html, /<h1 class="tag-page-title">[\s\S]*Terminal UI/);
  assert.match(html, /Explore 9 projects tagged Terminal UI/);
  assert.equal((html.match(/<article class="project-card">/g) ?? []).length, 9);
  assert.doesNotMatch(html, /data-pagefind-body/);
});

test("search components and browser assets are deployed with the catalogue", async () => {
  const html = await read("index.html");
  for (const component of ["input", "summary", "results"]) {
    assert.match(html, new RegExp(`<pagefind-${component}[\\s>]`));
  }
  assert.match(html, /class="[^"]*\bpf-result-image\b[^"]*" src="\{\{ meta\.thumbnail \}\}"/);
  assert.doesNotMatch(html, /class="pf-result-excerpt"/);
  assert.match(html, /data-search-clear/);
  assert.match(html, /data-search-focus/);
  assert.match(html, /pf-input-clear"\)\?\.click\(\)/);
  for (const asset of ["pagefind-component-ui.js", "pagefind-component-ui.css", "pagefind.js"]) {
    assert.ok((await stat(new URL(`pagefind/${asset}`, site))).size > 0);
  }
  for (const file of ["index.html", ...projects]) {
    assert.match(await read(file), /type="module" src="pagefind\/pagefind-component-ui\.js"/, file);
  }
});

test("luvml is included with its local screenshot and thumbnail", async () => {
  const markdown = await readFile(new URL("luvml.md", root), "utf8");
  const html = await read("luvml.html");
  assert.match(markdown, /^learnMoreHref: https:\/\/github\.com\/luvml\/luvml$/m);
  assert.match(markdown, /^image: images\/ui-luvml\.png$/m);
  assert.match(html, /id="code-example"/);
  assert.match(html, /data-pagefind-meta="thumbnail:images\/thumbnail-luvml\.png"/);
  assert.match(await read("index.html"), /href="luvml\.html"/);
  assert.ok((await stat(new URL("images/ui-luvml.png", site))).size > 0);
  assert.ok((await stat(new URL("images/thumbnail-luvml.png", site))).size > 0);
});
