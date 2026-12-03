/* Header dropdowns (About, Experience), chat label and extra chatbot answers */
(function () {
  const drops = [...document.querySelectorAll(".nav-drop")];
  const closeAll = (except) => drops.forEach((d) => {
    if (d === except) return;
    d.classList.remove("open");
    const b = d.querySelector(".nav-drop-btn");
    if (b) b.setAttribute("aria-expanded", "false");
  });

  drops.forEach((drop) => {
    const btn = drop.querySelector(".nav-drop-btn");
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      closeAll(drop);
      const open = drop.classList.toggle("open");
      btn.setAttribute("aria-expanded", String(open));
    });
    drop.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => closeAll()));
  });
  document.addEventListener("click", (e) => { if (!e.target.closest(".nav-drop")) closeAll(); });

  // Highlight the dropdown button while you are on one of its pages
  const mark = () => {
    let current = "";
    document.querySelectorAll("section[id]").forEach((s) => { if (window.scrollY >= s.offsetTop - 120) current = s.id; });
    drops.forEach((d) => d.classList.toggle("active", (d.dataset.group || "").split(",").includes(current)));
  };
  window.addEventListener("scroll", mark, { passive: true });
  mark();

  // "Chat with Omer's Assistant" label opens the chat and hides while it is open
  const label = document.getElementById("chatLabel");
  const fab = document.getElementById("chatFab");
  const chat = document.getElementById("chat");
  if (label && fab && chat) {
    label.addEventListener("click", () => fab.click());
    new MutationObserver(() => label.classList.toggle("hidden", chat.classList.contains("open")))
      .observe(chat, { attributes: true, attributeFilter: ["class"] });
  }

})();
