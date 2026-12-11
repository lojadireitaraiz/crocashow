// New page navigations start at the top; hash links and browser history keep their native behavior.
if (typeof window !== "undefined") {
  const w = window as unknown as { __crocaScrollTop?: boolean };
  if (!w.__crocaScrollTop) {
    w.__crocaScrollTop = true;
    const scrollToTop = () => {
      window.scrollTo(0, 0);
      document.querySelectorAll<HTMLElement>("main, [data-scroll-container]").forEach((el) => {
        if (el.scrollHeight > el.clientHeight) el.scrollTop = 0;
      });
    };
    const pushState = window.history.pushState.bind(window.history);
    window.history.pushState = (data: unknown, unused: string, url?: string | URL | null) => {
      const previousPath = window.location.pathname;
      pushState(data, unused, url);
      if (window.location.pathname !== previousPath) requestAnimationFrame(() => requestAnimationFrame(scrollToTop));
    };
  }
}
export {};
