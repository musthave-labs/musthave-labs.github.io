// 화면에 들어온 요소에 data-revealed 를 한 번 붙인다. 움직임은 CSS 가 맡는다.
const targets = document.querySelectorAll<HTMLElement>('[data-reveal]');

function reveal(element: HTMLElement): void {
  element.dataset.revealed = '';
}

if (!('IntersectionObserver' in window)) {
  targets.forEach(reveal);
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        reveal(entry.target as HTMLElement);
        observer.unobserve(entry.target);
      }
    },
    { rootMargin: '0px 0px -12% 0px' },
  );
  targets.forEach((target) => observer.observe(target));
}
