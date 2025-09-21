// Seleccionamos todos los girasoles
const sunflowers = document.querySelectorAll('.sunflower');

// Cuando termine la animación de florecer, que empiecen a balancearse
sunflowers.forEach((sunflower, index) => {
  sunflower.addEventListener('animationend', () => {
    sunflower.style.animation = `sway 3s ease-in-out infinite`;
    sunflower.style.animationDelay = `${index * 0.5}s`; // escalonado
  });
});
