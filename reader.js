// The complete text is loaded only when requested. Reading does not advance the scene.
(() => {
  const dialog = $("reader"),
    paper = $("paper"),
    back = $("shelfBack"),
    bar = $("editions");
  let collection, bookId, edition, pages, loaded;
  const marks = new Map();
  const key = () => bookId + "-" + edition;
  function mark() {
    if (bookId) marks.set(key(), paper.scrollTop);
  }
  function add(tag, content, root = paper) {
    const el = document.createElement(tag);
    el.textContent = content;
    root.append(el);
    return el;
  }
  function load() {
    if (!loaded)
      loaded = new Promise((ok, fail) => {
        const script = add("script", "", document.body);
        script.src = "assets/books.js?v=21";
        script.onload = () => {
          collection = window.novelLibrary;
          ok();
        };
        script.onerror = () => {
          loaded = null;
          script.remove();
          fail();
        };
      });
    return loaded;
  }
  function header() {
    bar.replaceChildren();
    ["한국어 · 자동 번역", "English", "Русский"].forEach((label, i) => {
      const b = button(bar, "", label, () => {
        mark();
        edition = i;
        display();
      });
      b.setAttribute("aria-pressed", i === edition);
    });
    back.textContent = bookId
      ? t("‹ 이 장면의 목차|‹ Contents|‹ Содержание")
      : t("‹ 대화로 돌아가기|‹ Back to scene|‹ К сцене");
    back.onclick = () => {
      if (bookId) {
        mark();
        bookId = null;
        display();
      } else dialog.close();
    };
    $("readClose").setAttribute("aria-label", t("닫기|Close|Закрыть"));
  }
  function display() {
    header();
    paper.replaceChildren();
    paper.lang = ["ko", "en", "ru"][edition];
    const title = (id) => collection[id].titles[edition],
      l = (a) => a.split("|")[edition];
    if (!bookId) {
      add(
        "small",
        l(
          "장면에 해당하는 소설 전문|Complete chapters for this scene|Главы романа целиком",
        ),
      );
      add("h2", l(ch().title));
      add(
        "p",
        l(
          "한국어 전문은 가넷 영어판의 자동 번역입니다. 이름이나 문장에 오류가 있을 수 있습니다. 문단 아래에서 영어를 확인할 수 있습니다.|Constance Garnett’s English translation. Choose a chapter to read it in full.|Оригинальный текст романа Ф. М. Достоевского. Выберите главу.",
        ),
      );
      pages.forEach((id, i) => {
        const b = button(
          paper,
          "list",
          String(i + 1).padStart(2, "0") + "　" + title(id),
          () => {
            bookId = id;
            display();
          },
        );
        if (id === ch().lines[s.line][5]) b.classList.add("current");
      });
    } else {
      const n = pages.indexOf(bookId),
        entry = collection[bookId];
      add("small", n + 1 + " / " + pages.length + "　·　" + l(ch().title));
      add("h2", title(bookId));
      if (edition === 0)
        add(
          "small",
          "가넷 영어판을 자동 번역한 참고문입니다. 문단별로 영어와 대조할 수 있습니다.",
        );
      const texts = [entry.ko, entry.en, entry.ru][edition];
      const sections = new Map();
      for (const section of entry.sections || []) {
        const i = section[edition];
        const jump = button(paper, "jump", texts[i], () =>
          sections.get(i).scrollIntoView({ block: "start" }),
        );
        sections.set(i, jump);
      }
      for (const [i, txt] of texts.entries()) {
        if (sections.has(i)) sections.set(i, add("h3", txt));
        else add("p", txt);
        if (edition === 0) {
          const d = add("details", "");
          add("summary", "English", d);
          const en = add("p", entry.en[i], d);
          en.lang = "en";
        }
      }
      if (n + 1 < pages.length)
        button(paper, "continue", title(pages[n + 1]) + " ›", () => {
          mark();
          bookId = pages[n + 1];
          display();
        });
      else
        button(
          paper,
          "continue",
          l("대화로 돌아가기|Return to scene|Вернуться к сцене"),
          () => dialog.close(),
        );
    }
    paper.scrollTop = bookId ? marks.get(key()) || 0 : 0;
    paper.focus({ preventScroll: true });
  }
  dialog.addEventListener("close", mark);
  $("readClose").onclick = () => dialog.close();
  $("read").onclick = async () => {
    pages = ch().books;
    if (!pages) return;
    edition = s.lang;
    bookId = null;
    dialog.showModal();
    bar.replaceChildren();
    back.textContent = "";
    paper.textContent = "…";
    try {
      await load();
      if (dialog.open) display();
    } catch {
      paper.textContent = t(
        "본문을 불러오지 못했습니다. 다시 열어 주세요.|Could not load the text. Please reopen.|Не удалось загрузить текст. Откройте ещё раз.",
      );
    }
  };
})();
