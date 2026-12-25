// Render the reduced-motion layers and social preview from the same shaders as the live scene.
// Use CHROME_BIN to specify the same browser used by the Playwright suite.
import { chromium } from "playwright-core";
import { readFileSync, writeFileSync } from "node:fs";
import ts from "typescript";

const browser = await chromium.launch({
  executablePath: process.env.CHROME_BIN || "/usr/bin/chromium",
  args: ["--enable-unsafe-swiftshader"],
});
try {
  const page = await browser.newPage();
  const modules = {
    "/water.js": "src/shaders/water.ts",
    "/glass.js": "src/shaders/glass.ts",
    "/sculpture.js": "src/components/three/sculpture.ts",
  };
  await page.route("**/*", async (route) => {
    const path = new URL(route.request().url()).pathname;
    if (path === "/") return route.fulfill({
      contentType: "text/html",
      body: '<script type="importmap">{"imports":{"three":"/three.module.js","@/shaders/glass":"/glass.js"}}</script>',
    });
    if (path === "/three.module.js" || path === "/three.core.js")
      return route.fulfill({ path: "node_modules/three/build" + path });
    if (path === "/spectrum.webp") return route.fulfill({ path: "public/scene" + path });
    if (!modules[path]) return route.abort();
    const { outputText } = ts.transpileModule(readFileSync(modules[path], "utf8"), {
      compilerOptions: { target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext },
    });
    return route.fulfill({ contentType: "text/javascript", body: outputText });
  });
  await page.goto("https://renderer.test/");
  const files = await page.evaluate(async () => {
    const T = await import("/three.module.js");
    const { makeCompass } = await import("/sculpture.js");
    const { waterVertex, waterFragment } = await import("/water.js");
    const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
    const scene = new T.Scene();
    const camera = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 10);
    camera.position.z = 5;
    const clock = { value: 2 };
    const { body, needle } = makeCompass(1, clock, { value: 1 });
    scene.add(body);
    const output = {};
    function render(key, width, height, view = camera) {
      renderer.setSize(width, height);
      renderer.render(scene, view);
      output[key] = renderer.domElement.toDataURL("image/webp", 0.94).split(",")[1];
    }
    needle.visible = false;
    render("compass", 1024, 1024);
    body.children.forEach((part) => { part.visible = part === needle; });
    render("needle", 1024, 1024);
    body.visible = false;
    const map = await new T.TextureLoader().loadAsync("/spectrum.webp");
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.flipY = false;
    const aspect = { value: 1.6 };
    const sea = new T.Mesh(new T.PlaneGeometry(2, 2, 44, 28), new T.ShaderMaterial({
      uniforms: {
        clock, aspect, spectrum: { value: map }, dive: { value: 0 }, light: { value: 1 },
        pulseTime: { value: -15 }, pulse: { value: new T.Vector2() }, pointer: { value: new T.Vector2() },
      },
      defines: { FINE: 1 },
      vertexShader: waterVertex,
      fragmentShader: waterFragment,
      depthWrite: false,
    }));
    scene.add(sea);
    render("water", 1600, 1000);
    aspect.value = 0.46;
    render("portrait", 780, 1688);
    aspect.value = 0.75;
    render("tablet", 900, 1200);
    aspect.value = 1.9;
    body.visible = true;
    body.children.forEach((part) => { part.visible = true; });
    body.rotation.set(-0.27, -0.33, 0);
    needle.rotation.z = -Math.PI / 6;
    const social = new T.PerspectiveCamera(40, aspect.value, 0.1, 20);
    social.position.z = 3.65;
    render("stack", 1520, 800, social);
    return output;
  });
  for (const [name, data] of Object.entries(files)) {
    writeFileSync("public/scene/" + name + ".webp", Buffer.from(data, "base64"));
  }
} finally {
  await browser.close();
}
