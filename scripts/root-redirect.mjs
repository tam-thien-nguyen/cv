// Replaces out/index.html with a plain HTML redirect to the default locale,
// so "/" works on any static host (no JavaScript needed).
import { writeFileSync } from "node:fs";

const target = "/de/";
const html = `<!doctype html>
<html lang="de">
  <head>
    <meta charset="utf-8" />
    <title>Tam Nguyen</title>
    <meta name="robots" content="noindex" />
    <meta http-equiv="refresh" content="0; url=${target}" />
    <link rel="canonical" href="${target}" />
    <script>location.replace("${target}" + location.hash);</script>
  </head>
  <body>
    <a href="${target}">Weiter zu Tam Nguyen</a>
  </body>
</html>
`;

writeFileSync(new URL("../out/index.html", import.meta.url), html);
console.log("✓ out/index.html → redirect to", target);
