import { useEffect } from "react";

const useModalCleanup = () => {
  useEffect(() => {
    const cleanup = () => {
      // Remove rogue iframes (e.g., from wallets with absurd z-index)
      document.querySelectorAll("iframe").forEach((el) => {
        const z = window.getComputedStyle(el).zIndex;
        if (z && parseInt(z) > 10000) el.remove();
      });

      // Remove lingering modal backdrop
      document.querySelectorAll(".modal-backdrop").forEach((el) => el.remove());

      // Fix body scroll locking
      document.body.classList.remove("modal-open");
      document.body.style.paddingRight = "0px";
    };

    cleanup();

    const observer = new MutationObserver(cleanup);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);
};

export default useModalCleanup;
