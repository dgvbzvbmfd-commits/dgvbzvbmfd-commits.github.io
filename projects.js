// Each group controls one preview. Native buttons also work with Enter and Space.
function bindChoices(container, render) {
  const buttons = document.querySelectorAll(container + ' .switch button');
  buttons.forEach((button, index) => {
    button.addEventListener('click', () => {
      buttons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
      render(index);
    });
  });
  render(0);
}

const activity = document.querySelector('#activity');
const choice = document.querySelector('#choice');
const ideas = [
  [activity.getAttribute('d'), choice.textContent],
  ['M10 41L43 8Q47 4 51 8L56 13Q60 17 56 21L23 54L6 58ZM10 41L23 54M37 14L50 27M16 47L43 20M32 57H58',
   '“What if I wrote a story about a character who finds out they’re living in a computer?”'],
  ['M6 14H58V49H6ZM25 24L41 32L25 40ZM32 49V56M20 56H44',
   '“I’ve been looking forward to the next episode of that series. I think I’ll just watch it.”']
];
bindChoices('.concept', index => {
  activity.setAttribute('d', ideas[index][0]);
  choice.textContent = ideas[index][1];
});

// Snapshot of steam_games_2026.csv, grouped by Primary_Genre and Price_USD.
// Keep the same five largest overall categories across all price filters.
// The last group combines the remaining seven labels, including Unknown.
const genres = [
  // Genre, games listed at $0, games listed above $0
  ['Action', 67, 512],
  ['Adventure', 13, 89],
  ['Indie', 1, 72],
  ['RPG', 4, 67],
  ['Casual', 6, 57],
  ['Other', 17, 95]
];
bindChoices('.dataset', filter => {
  const counts = genres.map(row => filter ? row[filter] : row[1] + row[2]);
  const total = counts.reduce((sum, n) => sum + n, 0);
  const rows = genres.map(([name], index) => {
    const row = document.createElement('li');
    const track = document.createElement('span');
    track.style.setProperty('--share', (100 * counts[index] / total) + '%');
    row.append(name, track, String(counts[index]));
    return row;
  });
  document.querySelector('#bars').replaceChildren(...rows);
  const share = (100 * counts[0] / total).toFixed(1);
  document.querySelector('#summary').textContent =
    `Action · ${share}% of ${total.toLocaleString('en-GB')} games`;
});
