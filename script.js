(() => {
  const status = document.querySelector("[data-chat-status]");
  const siteId = window.NORTH_STAR_CONFIG?.bubblavSiteId?.trim() ?? "";
  const setStatus = (message) => {
    if (status) status.textContent = message;
  };

  document.querySelectorAll("[data-chat-launch]").forEach((button) => {
    button.addEventListener("click", () => {
      setStatus(siteId
        ? "North Star is ready. Use the BubblaV chat bubble in the lower-right corner."
        : "This home is ready. Connect its BubblaV website record to activate North Star chat.");
      status?.focus();
    });
  });

  document.querySelectorAll("[data-prompt]").forEach((button) => {
    button.addEventListener("click", async () => {
      const prompt = button.dataset.prompt ?? "";
      setStatus(`Try this prompt in the chat: ${prompt}`);
      status?.focus();
      let copied = false;
      try {
        await navigator.clipboard.writeText(prompt);
        copied = true;
      } catch {
        copied = false;
      }
      if (copied) {
        setStatus(`Prompt copied: ${prompt} Open the chat bubble and paste it.`);
      }
    });
  });

  if (!siteId) return;

  const widget = document.createElement("script");
  widget.src = "https://www.bubblav.com/widget.js";
  widget.dataset.siteId = siteId;
  widget.async = true;
  widget.addEventListener("load", () => setStatus("North Star chat is connected. Use the bubble in the lower-right corner."));
  widget.addEventListener("error", () => setStatus("North Star chat could not load. Refresh the page and try again."));
  document.body.append(widget);
})();
