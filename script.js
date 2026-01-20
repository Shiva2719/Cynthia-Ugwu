const scroll = new LocomotiveScroll({
  el: document.querySelector(".main"),
  smooth: true,
});

const cursor = document.querySelector("#cursor");
window.addEventListener("mousemove", function (dets) {
  gsap.to(cursor, {
    x: dets.x,
    y: dets.y,
  });
});

function firstPageAnim() {
  let tl = gsap.timeline();
  tl.from(".nav", {
    y: 30,
    opacity: 0,
  });
  tl.to(".boundingElem", {
    y: 0,
    stagger: 0.2,
    duration: 0.7,
  });
  tl.from(
    ".heroFooter",
    {
      opacity: 0,
    },
    "-=.8"
  );
}
firstPageAnim();


let rotate = 0
let diffRotate = 0
document.querySelectorAll(".elem").forEach((elem) => {
  elem.addEventListener("mousemove", function (dets) {
    diffRotate = dets.clientX - rotate
    rotate = dets.clientX 
    let diff = dets.clientY- elem.getBoundingClientRect().top
    gsap.to(elem.querySelector("img"), {
      opacity: 1,
      y: diff,
      x: dets.clientX,
      rotate: gsap.utils.clamp(-20, 20, diffRotate),
      ease: "power3.out",
      duration: 0.3
    })
  });

  document.querySelectorAll(".elem").forEach((elem) => {
    elem.addEventListener("mouseleave", function (dets) {
      gsap.to(elem.querySelector("img"), {
          opacity:0,
      })
    });
  });
});
