/* KeroTok 3.9.3 - plugins. A plugin is a .json file: { "name": "...", "css": "..." }
   CSS only: no code runs, and plugins cannot load anything from the internet. */
let ktPluginList = null;

function ktSafeCss(css) {
  return typeof css === "string" && css.length < 200000 &&
    !/\\|@import|image-set|src\(|url\((?!\s*["']?data:)/i.test(css);
}

function ktApplyPlugins() {
  let style = document.getElementById("kt-plugins");
  if (!style) {
    style = document.createElement("style");
    style.id = "kt-plugins";
    document.documentElement.appendChild(style);
  }
  const css = (settings.plugins || []).filter((p) => p && p.on && ktSafeCss(p.css)).map((p) => p.css).join("\n");
  if (style.textContent !== css) style.textContent = css;
  ktDrawPlugins();
}

function ktDrawPlugins() {
  if (!ktPluginList) return;
  const list = settings.plugins || [];
  ktPluginList.replaceChildren(...list.map((p, i) => {
    const toggle = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: p.on ? "Turn off" : "Turn on" });
    toggle.addEventListener("click", () => ktSave({ plugins: list.map((x, j) => (j === i ? { ...x, on: !x.on } : x)) }));
    const remove = ktEl("button", { class: "kt-btn kt-sm", type: "button", text: "Remove" });
    remove.addEventListener("click", () => ktSave({ plugins: list.filter((_, j) => j !== i) }));
    return ktEl("div", { class: "kt-row kt-static" }, [
      ktEl("span", { class: "kt-label", text: String(p.name) }),
      ktEl("div", { class: "kt-row-end" }, [toggle, remove])
    ]);
  }));
}

async function ktAddPlugin(file) {
  try {
    const p = JSON.parse(await file.text());
    const name = String(p.name || "").trim().slice(0, 40);
    if (!name || !ktSafeCss(p.css)) throw new Error("bad");
    const others = (settings.plugins || []).filter((x) => x.name !== name);
    ktSave({ plugins: [...others, { name, css: p.css, on: true }] });
  } catch (_) {
    showQuickStatusToast("Plugin not added", "It needs a name and CSS without web links or backslashes.");
  }
}

function ktPluginGroup() {
  ktPluginList = ktEl("div", {});
  ktDrawPlugins();
  return ktGroup("plugins", "Plugins", [
    ktHint("Add a plugin file (.json) to change how TikTok looks."),
    ktPluginList,
    ktFileButton("Add plugin", ".json", ktAddPlugin)
  ]);
}
