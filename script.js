const body = document.querySelector('body');
let angle = 45;

function updateGradient() {
  angle += 0.1; // Adjust for speed
  body.style.background = linear-gradient($(45deg,  #2980B9, #00bbff, #eccd1e, #bdcf38));
  requestAnimationFrame(updateGradient);
}

updateGradient();