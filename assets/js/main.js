/* ==========================================================================
   GRHECIG site script — no dependencies.
   ========================================================================== */

/* ---- 1. Site settings: replace these with the official details ---------- */
const GRHECIG = {
  // Official email that receives form enquiries. Placeholder until confirmed.
  email: "hello@grhecig.example",
  // Official WhatsApp number in international format, digits only, e.g. "2376XXXXXXXX".
  // Leave empty to hide the WhatsApp shortcut button and WhatsApp send option.
  whatsapp: "",
};

(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ---- 2. Header: become solid once the hero is scrolled past ----------- */
  const header = $(".site-header");
  if (header && !header.classList.contains("site-header--light")) {
    const onScroll = () => header.classList.toggle("is-solid", window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  } else if (header) {
    header.classList.add("is-solid");
  }

  /* ---- 3. Mobile drawer -------------------------------------------------- */
  const drawer = $("#drawer");
  const openBtn = $(".menu-toggle");
  if (drawer && openBtn) {
    const closeBtn = $(".drawer__close", drawer);
    let lastFocus = null;
    const focusables = () => $$("a, button", drawer).filter((el) => !el.disabled);
    const open = () => {
      lastFocus = document.activeElement;
      drawer.classList.add("is-open");
      drawer.removeAttribute("hidden");
      openBtn.setAttribute("aria-expanded", "true");
      document.body.style.overflow = "hidden";
      closeBtn.focus();
    };
    const close = () => {
      drawer.classList.remove("is-open");
      drawer.setAttribute("hidden", "");
      openBtn.setAttribute("aria-expanded", "false");
      document.body.style.overflow = "";
      (lastFocus || openBtn).focus();
    };
    openBtn.addEventListener("click", open);
    closeBtn.addEventListener("click", close);
    drawer.addEventListener("click", (e) => { if (e.target === drawer) close(); });
    $$("a", drawer).forEach((a) => a.addEventListener("click", () => { if (a.hash && a.pathname === location.pathname) close(); }));
    drawer.addEventListener("keydown", (e) => {
      if (e.key === "Escape") return close();
      if (e.key !== "Tab") return;
      const f = focusables(); const first = f[0]; const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }

  /* ---- 3b. Departments dropdown in the desktop nav ----------------------- */
  $$(".nav__trigger").forEach((btn) => {
    const menu = document.getElementById(btn.getAttribute("aria-controls"));
    const item = btn.parentElement;
    if (!menu) return;
    let timer = null;
    let byHover = false;
    const isOpen = () => btn.getAttribute("aria-expanded") === "true";
    const set = (open) => {
      clearTimeout(timer);
      btn.setAttribute("aria-expanded", String(open));
      menu.hidden = !open;
      if (!open) byHover = false;
    };
    btn.addEventListener("click", () => {
      // A mouse user who opened it by hovering and then clicks wants it to stay open.
      if (byHover) { byHover = false; return; }
      set(!isOpen());
    });
    item.addEventListener("keydown", (e) => {
      const links = $$("a", menu);
      const i = links.indexOf(document.activeElement);
      if (e.key === "Escape" && isOpen()) { set(false); btn.focus(); }
      else if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!isOpen()) set(true);
        links[(i + 1) % links.length].focus();
      } else if (e.key === "ArrowUp" && i > -1) {
        e.preventDefault();
        i === 0 ? btn.focus() : links[i - 1].focus();
      }
    });
    item.addEventListener("focusout", (e) => { if (!item.contains(e.relatedTarget)) set(false); });
    document.addEventListener("click", (e) => { if (isOpen() && !item.contains(e.target)) set(false); });
    if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      item.addEventListener("mouseenter", () => { if (!isOpen()) { set(true); byHover = true; } else clearTimeout(timer); });
      item.addEventListener("mouseleave", () => {
        if (item.contains(document.activeElement) && !byHover) return;
        timer = setTimeout(() => set(false), 200);
      });
    }
  });

  /* ---- 4. Accessible tabs (any [role=tablist]) --------------------------- */
  $$("[role='tablist']").forEach((list) => {
    const tabs = $$("[role='tab']", list);
    const select = (tab, focus) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute("aria-controls"));
        if (panel) panel.hidden = !on;
      });
      if (focus) tab.focus();
      if (list.dataset.hash !== undefined) history.replaceState(null, "", "#" + tab.dataset.key);
    };
    tabs.forEach((tab, i) => {
      tab.addEventListener("click", () => select(tab));
      tab.addEventListener("keydown", (e) => {
        let n = null;
        if (e.key === "ArrowRight") n = tabs[(i + 1) % tabs.length];
        if (e.key === "ArrowLeft") n = tabs[(i - 1 + tabs.length) % tabs.length];
        if (e.key === "Home") n = tabs[0];
        if (e.key === "End") n = tabs[tabs.length - 1];
        if (n) { e.preventDefault(); select(n, true); }
      });
    });
    // Deep link support, e.g. get-involved.html#volunteer
    if (list.dataset.hash !== undefined && location.hash) {
      const match = tabs.find((t) => "#" + t.dataset.key === location.hash);
      if (match) select(match);
    }
  });

  /* ---- 5. Project status filter ----------------------------------------- */
  const filter = $(".filter");
  if (filter) {
    const btns = $$("button", filter);
    const items = $$(".project-list > [data-status]");
    const empties = $$(".empty-state[data-for]");
    const live = $("#filter-status");
    btns.forEach((b) => {
      const key = b.dataset.filter;
      const n = key === "all" ? items.length : items.filter((i) => i.dataset.status === key).length;
      const c = b.querySelector(".count"); if (c) c.textContent = "(" + n + ")";
      b.addEventListener("click", () => {
        btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        let shown = 0;
        items.forEach((i) => { const on = key === "all" || i.dataset.status === key; i.hidden = !on; if (on) shown++; });
        empties.forEach((e) => { e.hidden = !(e.dataset.for === key && shown === 0); });
        if (live) live.textContent = shown + (shown === 1 ? " item" : " items") + " shown";
      });
    });
  }

  /* ---- 6. Contact details from settings ---------------------------------- */
  $$("[data-email]").forEach((el) => {
    el.textContent = GRHECIG.email;
    if (el.tagName === "A") el.href = "mailto:" + GRHECIG.email;
  });
  const waLink = (text) => "https://wa.me/" + GRHECIG.whatsapp + (text ? "?text=" + encodeURIComponent(text) : "");
  const waFloat = $(".wa-float");
  if (waFloat) {
    if (GRHECIG.whatsapp) { waFloat.href = waLink("Hello GRHECIG, I would like to know more about your work."); waFloat.hidden = false; }
    else waFloat.hidden = true;
  }
  $$("[data-whatsapp]").forEach((el) => {
    if (GRHECIG.whatsapp) { el.href = waLink(); el.textContent = "+" + GRHECIG.whatsapp; }
  });

  /* ---- 7. Enquiry forms --------------------------------------------------- */
  // Static site: there is no server. A valid form prepares a message the
  // visitor sends from their own email app (or WhatsApp, if configured).
  $$("form[data-enquiry]").forEach((form) => {
    const summary = $(".alert--error", form);
    const success = $(".alert--success", form);
    const fields = () => $$("input, select, textarea", form).filter((f) => f.type !== "hidden");

    // Visible label text without the required star or "(optional)" hints
    const labelText = (el) => {
      if (!el) return "";
      const c = el.cloneNode(true);
      c.querySelectorAll(".req, .hint, a").forEach((n) => n.remove());
      return c.textContent.replace(/\s+/g, " ").trim();
    };
    const messageFor = (f) => {
      const clean = labelText(form.querySelector('label[for="' + f.id + '"]')) || f.name;
      if (f.validity.valueMissing) return f.dataset.msg || "Enter your " + clean.toLowerCase() + ".";
      if (f.validity.typeMismatch && f.type === "email") return "Enter an email address like name@example.com.";
      if (f.validity.patternMismatch && f.type === "tel") return "Enter a phone number using digits, spaces or a leading +.";
      if (f.validity.tooShort) return clean + " needs at least " + f.minLength + " characters.";
      return "Check this field.";
    };
    const errEl = (f) => document.getElementById(f.id + "-error");
    const showError = (f) => {
      const e = errEl(f); if (!e) return;
      if (f.checkValidity()) { f.removeAttribute("aria-invalid"); e.classList.remove("is-visible"); e.textContent = ""; }
      else { f.setAttribute("aria-invalid", "true"); e.textContent = messageFor(f); e.classList.add("is-visible"); }
    };
    // Validate on blur, then live once a field has been flagged
    fields().forEach((f) => {
      f.addEventListener("blur", () => { if (f.value || f.type === "checkbox") showError(f); });
      f.addEventListener("input", () => { if (f.getAttribute("aria-invalid")) showError(f); });
      f.addEventListener("change", () => { if (f.getAttribute("aria-invalid")) showError(f); });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      success.hidden = true;
      const invalid = fields().filter((f) => !f.checkValidity());
      invalid.forEach(showError);
      fields().filter((f) => f.checkValidity()).forEach(showError);
      if (invalid.length) {
        const ul = $("ul", summary); ul.innerHTML = "";
        invalid.forEach((f) => {
          const li = document.createElement("li"); const a = document.createElement("a");
          a.href = "#" + f.id; a.textContent = messageFor(f);
          a.addEventListener("click", (ev) => { ev.preventDefault(); f.focus(); });
          li.appendChild(a); ul.appendChild(li);
        });
        summary.hidden = false; summary.focus();
        return;
      }
      summary.hidden = true;

      // Build a readable message from the labelled fields
      const nameField = $('[autocomplete="name"]', form);
      const who = nameField && nameField.value.trim() ? nameField.value.trim() : "website visitor";
      const subject = form.dataset.enquiry + " enquiry from " + who;
      const lines = [];
      $$(".field", form).forEach((wrap) => {
        const label = $("label, legend", wrap); if (!label) return;
        const inputs = $$("input, select, textarea", wrap);
        let val = "";
        if (inputs.length && inputs[0].type === "checkbox" && wrap.tagName === "FIELDSET") val = inputs.filter((i) => i.checked).map((i) => i.value).join(", ");
        else if (inputs[0] && inputs[0].type !== "checkbox") val = inputs[0].value.trim();
        if (val) lines.push(labelText(label) + ": " + val);
      });
      const body = lines.join("\n") + "\n\nSent from the GRHECIG website " + form.dataset.enquiry.toLowerCase() + " form.";

      const mail = $("[data-send='email']", success);
      mail.href = "mailto:" + GRHECIG.email + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      const wa = $("[data-send='whatsapp']", success);
      if (wa) { if (GRHECIG.whatsapp) { wa.href = waLink(subject + "\n\n" + body); wa.hidden = false; } else wa.hidden = true; }
      success.hidden = false; success.focus();
    });
  });

  /* ---- 8. Footer year ---------------------------------------------------- */
  $$("[data-year]").forEach((el) => (el.textContent = new Date().getFullYear()));
})();
