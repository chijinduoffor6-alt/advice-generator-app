const adviceId = document.querySelector('.advice-id');
const adviceText = document.querySelector('.advice-text');
const diceButton = document.querySelector('.dice-button');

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

window.addEventListener('load', fetchAdvice);

diceButton.addEventListener('click', fetchAdvice);
