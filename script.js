const adviceId = document.querySelector('.advice-id');
const adviceText = document.querySelector('.advice-text');
const diceButton = document.querySelector('.dice-button');
const dividerImage = document.querySelector('.divider img');

const API_URL = 'https://api.adviceslip.com/advice';

async function fetchAdvice() {
  try {
    diceButton.disabled = true;
    adviceId.textContent = 'Advice #...';
    adviceText.textContent = 'Loading new advice...';

    const response = await fetch(`${API_URL}?timestamp=${Date.now()}`);
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    const slip = data.slip;

    adviceId.textContent = `Advice #${slip.id}`;
    adviceText.textContent = `“${slip.advice}”`;
  } catch (error) {
    adviceId.textContent = 'Advice #000';
    adviceText.textContent = 'Sorry, something went wrong. Please try again.';
    console.error('Advice API error:', error);
  } finally {
    diceButton.disabled = false;
  }
}

function updateDivider() {
  const small = window.matchMedia('(max-width: 767px)').matches;
  dividerImage.src = small ? 'images/pattern-divider-mobile.svg' : 'images/pattern-divider-desktop.svg';
}

window.addEventListener('load', () => {
  updateDivider();
  fetchAdvice();
});
window.addEventListener('resize', updateDivider);

diceButton.addEventListener('click', fetchAdvice);
