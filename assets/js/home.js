// document.addEventListener("DOMContentLoaded", () => {
//   const section = document.querySelector(".section-lookout");
//   const card = document.querySelector(".lookout-card");
//   const photo = document.querySelector(".lookout-right img");
//   let revealed = false;

//   const onScroll = () => {
//     const r = section.getBoundingClientRect();
//     const vh = innerHeight || 1;
//     const p = Math.max(0, Math.min(1, 1 - r.top / (vh + r.height))); // 0→1

//     // push image slightly back
//     photo.style.transform = `translateY(${(1 - p) * 20}px) scale(${1.03 - p * 0.04
//       })`;
//     photo.style.filter = `brightness(${1 - p * 0.08})`;

//     // lift the card once it enters
//     if (!revealed && card.getBoundingClientRect().top < vh * 0.85) {
//       card.classList.add("reveal");
//       revealed = true;
//     }
//   };

//   onScroll();
//   addEventListener("scroll", onScroll, { passive: true });
// });





document.addEventListener("DOMContentLoaded", function () {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    item.addEventListener("toggle", function () {
      if (item.open) {
        // Close all others when one opens
        faqItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.removeAttribute("open");
          }
        });
      }
    });
  });

  // Optional: make the first one open by default
  if (faqItems.length > 0) {
    faqItems[0].setAttribute("open", "");
  }
});