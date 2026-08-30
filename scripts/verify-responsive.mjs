import { spawn } from "node:child_process";
import { mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

const baseUrl = process.env.BASE_URL ?? "http://127.0.0.1:3100";
const widths = (process.env.RESPONSIVE_WIDTHS ?? "320,360,375,390,412,768,1440")
  .split(",")
  .map(Number);
const viewportHeight = Number(process.env.RESPONSIVE_HEIGHT ?? 844);
const screenshotDir = process.env.SCREENSHOT_DIR;
const chrome = process.env.CHROME_PATH ?? (process.platform === "win32"
  ? "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe"
  : process.platform === "darwin"
    ? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
    : "google-chrome");

const profile = await mkdtemp(path.join(os.tmpdir(), "lof-responsive-"));
const child = spawn(chrome, [
  "--headless=new",
  "--disable-gpu",
  "--no-first-run",
  "--no-default-browser-check",
  "--remote-debugging-port=0",
  `--user-data-dir=${profile}`,
  "about:blank",
], { stdio: "ignore" });
const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

let port;
for (let attempt = 0; attempt < 100; attempt += 1) {
  try {
    const active = await readFile(path.join(profile, "DevToolsActivePort"), "utf8");
    port = Number(active.split(/\r?\n/)[0]);
    break;
  } catch {
    await wait(50);
  }
}
if (!port) throw new Error("Chrome DevTools endpoint did not become ready");

const sitemap = await (await fetch(`${baseUrl}/sitemap.xml`)).text();
const routes = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => new URL(match[1]).pathname);
if (routes.length !== 30) throw new Error(`Expected 30 approved public routes, found ${routes.length}`);

const page = await fetch(`http://127.0.0.1:${port}/json/new?about%3Ablank`, { method: "PUT" }).then((response) => response.json());
const socket = new WebSocket(page.webSocketDebuggerUrl);
await new Promise((resolve, reject) => {
  socket.addEventListener("open", resolve, { once: true });
  socket.addEventListener("error", reject, { once: true });
});

let commandId = 0;
const pending = new Map();
const events = new Map();
const observers = new Map();
socket.addEventListener("message", ({ data }) => {
  const message = JSON.parse(data);
  if (message.id) {
    const task = pending.get(message.id);
    pending.delete(message.id);
    if (message.error) task.reject(new Error(message.error.message));
    else task.resolve(message.result);
    return;
  }
  const queue = events.get(message.method);
  if (queue?.length) queue.shift()(message.params);
  for (const observer of observers.get(message.method) ?? []) observer(message.params);
});

function send(method, params = {}) {
  const id = ++commandId;
  socket.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

function once(method) {
  return new Promise((resolve) => {
    const queue = events.get(method) ?? [];
    queue.push(resolve);
    events.set(method, queue);
  });
}

await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
const matrix = [];
let browserConsole = [];
let externalAuthRequests = [];
observers.set("Runtime.consoleAPICalled", [({ type, args }) => {
  if (type === "error") browserConsole.push(args.map((arg) => String(arg.value ?? arg.description ?? "error")).join(" ").slice(0, 300));
}]);
observers.set("Runtime.exceptionThrown", [({ exceptionDetails }) => {
  browserConsole.push(String(exceptionDetails.text ?? "Uncaught exception").slice(0, 300));
}]);
observers.set("Network.requestWillBeSent", [({ request }) => {
  if (/google(?:apis)?\.com|supabase\.co|property-identity/i.test(request.url)) externalAuthRequests.push(request.url);
}]);

for (const width of widths) {
  await send("Emulation.setDeviceMetricsOverride", {
    width,
    height: viewportHeight,
    deviceScaleFactor: 1,
    mobile: true,
    screenWidth: width,
    screenHeight: viewportHeight,
  });

  for (const route of routes) {
    browserConsole = [];
    externalAuthRequests = [];
    const loaded = once("Page.loadEventFired");
    await send("Page.navigate", { url: `${baseUrl}${route}` });
    await loaded;
    await wait(60);
    const evaluation = await send("Runtime.evaluate", {
      returnByValue: true,
      expression: `(() => {
        const viewportWidth = document.documentElement.clientWidth;
        const visible = [...document.body.querySelectorAll('*')].filter((element) => {
          const style = getComputedStyle(element);
          const rect = element.getBoundingClientRect();
          return style.display !== 'none' && style.visibility !== 'hidden' && rect.width > 0 && rect.height > 0;
        });
        const identify = (element) => {
          const rect = element.getBoundingClientRect();
          const classes = [...element.classList].slice(0, 3).join('.');
          return {
            element: element.tagName.toLowerCase() + (element.id ? '#' + element.id : '') + (classes ? '.' + classes : ''),
            width: Number(rect.width.toFixed(2)),
            left: Number(rect.left.toFixed(2)),
            right: Number(rect.right.toFixed(2)),
          };
        };
        const overflowing = visible.filter((element) => {
          const rect = element.getBoundingClientRect();
          return rect.left < -0.5 || rect.right > viewportWidth + 0.5;
        }).map(identify);
        const offscreenControls = visible.filter((element) => {
          if (!element.matches('a,button,input,select,textarea,[role="button"]')) return false;
          const rect = element.getBoundingClientRect();
          return rect.left < -0.5 || rect.right > viewportWidth + 0.5;
        }).map(identify);
        return {
          viewportWidth,
          documentScrollWidth: document.documentElement.scrollWidth,
          bodyScrollWidth: document.body.scrollWidth,
          overflowing,
          offscreenControls,
        };
      })()`,
    });
    matrix.push({
      width,
      route,
      ...evaluation.result.value,
      consoleErrors: [...new Set(browserConsole)],
      externalAuthRequests: [...new Set(externalAuthRequests)],
    });

    if (screenshotDir && route === "/" && [320, 390, 768, 1440].includes(width)) {
      await mkdir(screenshotDir, { recursive: true });
      const metrics = await send("Page.getLayoutMetrics");
      const content = metrics.cssContentSize;
      const shot = await send("Page.captureScreenshot", {
        format: "png",
        captureBeyondViewport: true,
        fromSurface: true,
        clip: { x: 0, y: 0, width, height: content.height, scale: 1 },
      });
      await writeFile(path.join(screenshotDir, `homepage-${width}.png`), Buffer.from(shot.data, "base64"));
    }
  }
}

const failures = matrix.filter((entry) =>
  entry.documentScrollWidth > entry.viewportWidth
  || entry.bodyScrollWidth > entry.viewportWidth
  || entry.overflowing.length > 0
  || entry.offscreenControls.length > 0
  || entry.consoleErrors.length > 0
  || entry.externalAuthRequests.length > 0);
const summary = widths.map((width) => ({
  width,
  routes: matrix.filter((entry) => entry.width === width).length,
  failures: failures.filter((entry) => entry.width === width).length,
}));
console.log(JSON.stringify({ baseUrl, routeCount: routes.length, widths, summary, failures }, null, 2));

socket.close();
child.kill();
await new Promise((resolve) => child.once("exit", resolve));
await wait(100);
await rm(profile, { recursive: true, force: true }).catch(() => undefined);
if (failures.length) process.exitCode = 1;
