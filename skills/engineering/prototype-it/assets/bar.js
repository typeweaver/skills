// The bar at the bottom of an opened variant. Load it after setup.js. Nothing to change here.
(() => {
  const { variants, switches, labels } = window.PROTOTYPE;
  const root = new URL(".", document.currentScript.src);
  const parameters = new URLSearchParams(location.search);
  if (parameters.has("preview")) return;

  const current = location.href.slice(root.href.length).split("/")[0];
  const query = (changes = {}) => {
    const next = new URLSearchParams();
    for (const { parameter } of switches) {
      const value = changes[parameter] ?? parameters.get(parameter);
      if (value) next.set(parameter, value);
    }
    return next.size > 0 ? `?${next}` : "";
  };
  const element = (tag, properties = {}, children = []) => {
    const node = Object.assign(document.createElement(tag), properties);
    node.append(...children);
    return node;
  };

  const style = `
    :host { all: initial; position: fixed; inset: auto 0 16px; z-index: 2147483647;
      display: flex; justify-content: center; pointer-events: none; }
    nav, .show { pointer-events: auto; font: 500 13px/1 system-ui, sans-serif; color: #f5f5f4;
      background: #1c1917; border: 1px solid #44403c; border-radius: 14px; box-shadow: 0 8px 28px #0005; }
    nav { display: flex; flex-wrap: wrap; align-items: center; gap: 4px; padding: 5px; margin: 0 16px; }
    [hidden] { display: none !important; }
    a, button, select { font: inherit; color: inherit; background: none; border: 0; border-radius: 9px;
      height: 32px; padding: 0 11px; display: inline-flex; align-items: center; cursor: pointer; text-decoration: none; }
    a:hover, button:hover, select:hover { background: #34302d; }
    a[aria-current] { background: #f5f5f4; color: #1c1917; }
    :focus-visible { outline: 2px solid #fbbf24; outline-offset: 1px; }
    select option { color: #1c1917; background: #fff; }
    label { display: inline-flex; align-items: center; color: #a8a29e; padding-left: 9px; }
    label select { color: #f5f5f4; padding: 0 6px; }
    i { width: 1px; height: 18px; background: #44403c; margin: 0 3px; }
    .show { height: 34px; }
  `;

  const links = variants.map((variant) => {
    const link = element("a", {
      href: `${root.href}${variant.id}/index.html${query()}`,
      textContent: variant.name,
      title: variant.idea,
    });
    if (variant.id === current) link.setAttribute("aria-current", "page");
    return link;
  });
  const choices = switches.map(({ parameter, label, options }) => {
    const select = element(
      "select",
      {
        onchange: () =>
          location.assign(`${location.pathname}${query({ [parameter]: select.value })}`),
      },
      options.map((option) =>
        element("option", { value: option.value, textContent: option.label }),
      ),
    );
    select.value = parameters.get(parameter) ?? options[0].value;
    return element("label", {}, [label, select]);
  });
  const hide = element("button", { type: "button", textContent: "×", title: labels.hide });
  hide.setAttribute("aria-label", labels.hide);
  const show = element("button", {
    type: "button",
    className: "show",
    textContent: labels.show,
    hidden: true,
  });
  const bar = element("nav", { ariaLabel: labels.variants }, [
    element("a", { href: `${root.href}index.html${query()}`, textContent: `← ${labels.overview}` }),
    element("i"),
    ...links,
    element("i"),
    ...choices,
    hide,
  ]);
  const toggle = (hidden) => {
    bar.hidden = hidden;
    show.hidden = !hidden;
    (hidden ? show : hide).focus();
  };
  hide.addEventListener("click", () => toggle(true));
  show.addEventListener("click", () => toggle(false));

  const mount = () => {
    const host = document.body.appendChild(element("div"));
    host.attachShadow({ mode: "open" }).append(element("style", { textContent: style }), bar, show);
  };
  if (document.body) mount();
  else addEventListener("DOMContentLoaded", mount);
})();
