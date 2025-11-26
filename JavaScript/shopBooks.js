const row = document.getElementById('booksRow');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  function getStep() {
    const card = row.querySelector('.book-card');
    if (!card) return 200;
    const gap = 25;
    return card.offsetWidth + gap;
  }

  prevBtn.addEventListener('click', () => {
    row.scrollBy({
      left: -getStep(),
      behavior: 'smooth'
    });
  });

  nextBtn.addEventListener('click', () => {
    row.scrollBy({
      left: getStep(),
      behavior: 'smooth'
    });
  });