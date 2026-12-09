// Add the desktop-only layout class without changing the shared mobile web app files.
const applyDesktopLayout = () => {
  if (document.documentElement) {
    document.documentElement.classList.add("desktop-app");
  }
};

applyDesktopLayout();

const observer = new MutationObserver(() => {
  applyDesktopLayout();
  if (document.documentElement?.classList.contains("desktop-app")) {
    observer.disconnect();
  }
});

observer.observe(document, { childList: true, subtree: true });
document.addEventListener("DOMContentLoaded", applyDesktopLayout, { once: true });
