gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

// --- Column Animation ---
const leftCol = document.querySelector(".column.left .column-inner") || document.querySelector(".column.left");
const middleCol = document.querySelector(".column.middle .column-inner");
const rightCol = document.querySelector(".column.right .column-inner");

const leftAnim = gsap.to(leftCol, { y: -leftCol.scrollHeight / 4, duration: 18, ease: "linear", repeat: -1 });
const middleAnim = gsap.to(middleCol, { y: -middleCol.scrollHeight / 4, duration: 18, ease: "linear", repeat: -1 });
const rightAnim = gsap.to(rightCol, { y: -rightCol.scrollHeight / 4, duration: 18, ease: "linear", repeat: -1 });

ScrollTrigger.create({
  trigger: ".mosaic-section",
  start: "top top",
  end: "bottom bottom",
  onUpdate: self => {
    if (window.innerWidth > 768) {
      const dir = self.direction;
      leftAnim.timeScale(dir === 1 ? 1 : -1);
      middleAnim.timeScale(dir === 1 ? -1 : 1);
      rightAnim.timeScale(dir === 1 ? 1 : -1);
    } else {
      leftAnim.timeScale(1);
      middleAnim.timeScale(-1);
      rightAnim.timeScale(1);
    }
  }
});

// // Overlay 
// (function() {
//   const overlay = document.querySelector('.mosaic-overlay');
//   if(!overlay) return;

//   const overlayText = overlay.querySelector('.overlay-text');
//   const overlayPhoto = overlay.querySelector('.overlay-photo'); 
//   if(!overlayText) return;

//   let overlayTimer = null;

//   // First, hide the overlay completely
//   gsap.set(overlay, {opacity: 0, pointerEvents: 'none'});
//   gsap.set(overlayText, {opacity: 0, y: 30});
//   if(overlayPhoto) gsap.set(overlayPhoto, {opacity: 0, scale: 0.9});

//   const showOverlay = () => {
//     gsap.to(overlay, {opacity: 1, pointerEvents: 'auto', duration: 0.8, ease: 'power2.out'});
//     gsap.to(overlayText, {opacity: 1, y: 0, duration: 1, ease: 'power3.out'});
//     if(overlayPhoto) gsap.to(overlayPhoto, {opacity: 1, scale: 1, duration: 1.4, ease: 'power3.out', delay: 0.3});
//     startHideTimer();
//   };

//   const hideOverlay = () => {
//     gsap.to(overlay, {opacity: 0, pointerEvents: 'none', duration: 1.2, ease: 'power2.inOut'});
//   };

//   const startHideTimer = () => {
//     clearTimeout(overlayTimer);
//     overlayTimer = setTimeout(hideOverlay, 6000);
//   };

//   // SscrollTrigger to show/hide the overlay
//   const mosaicSection = document.querySelector('.mosaic-section');
//   if(!mosaicSection) return;

//   ScrollTrigger.create({
//     trigger: mosaicSection,
//     start: 'top center',
//     end: 'bottom top',
//     onEnter: () => showOverlay(),      
//     onEnterBack: () => showOverlay()   
//   });
// })();








































