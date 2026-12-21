
      const $ = (s) => document.querySelector(s),
        all = (s) => [...document.querySelectorAll(s)];
      if (!$(".grid")) $("#photo").remove();

      $(".legal").after($("#privacy"));
      function expandPanel(id, trigger = document.activeElement) {
        const panel = $(id);
        panel.returnTo = trigger;
        panel.hidden = false;
        panel.focus({preventScroll:true});
        panel.scrollIntoView({block:"start"});
      }
      function closePanel(panel) {
        panel.hidden = true;
        if (panel.restoreGrid) {
          panel.restoreGrid();
          panel.returnTo.focus({preventScroll:true});
          panel.returnTo.scrollIntoView({block:"center",behavior:"instant"});
        } else panel.returnTo?.focus();
      }
      all("[data-close] button:first-child").forEach(button => {
        button.onclick = () => closePanel(button.closest(".inlinePanel"));
      });
      all(".inlinePanel").forEach(panel => panel.addEventListener("keydown", e => {
        if(e.key==="Escape") closePanel(panel);
      }));
