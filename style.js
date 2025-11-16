function toggleHero(id) {
  const heroes = document.querySelectorAll('.hero');
  const cards = document.querySelectorAll('.player-card');
  const hero = document.getElementById(id);
  const card = hero.parentElement;

  // Check if the clicked card is already active
  const isActive = card.classList.contains('active');

  // Reset all cards and hide all heroes
  heroes.forEach(h => h.style.display = 'none');
  cards.forEach(c => c.classList.remove('active'));

  // If it wasn't active before, activate it
  if (!isActive) {
    hero.style.display = 'block';
    card.classList.add('active');
  }

  document.addEventListener('click', function (event) {
  const cards = document.querySelectorAll('.player-card');
  let clickedInside = false;

  cards.forEach(card => {
    if (card.contains(event.target)) {
      clickedInside = true;
    }
  });

  // If clicked outside all cards → reset
  if (!clickedInside) {
    const heroes = document.querySelectorAll('.hero');
    heroes.forEach(h => h.style.display = 'none');
    cards.forEach(c => c.classList.remove('active'));
  }
});
}