const words = [
  { hiragana: 'ありがとう', romaji: 'arigatou' },
  { hiragana: 'こんにちは', romaji: 'konnichiha' },
  { hiragana: 'さくら', romaji: 'sakura' },
  { hiragana: 'にほんご', romaji: 'nihongo' },
  { hiragana: 'おやすみ', romaji: 'oyasumi' },
  { hiragana: 'たいへん', romaji: 'taihen' },
  { hiragana: 'げんき', romaji: 'genki' },
  { hiragana: 'がっこう', romaji: 'gakkou' },
  { hiragana: 'ともだち', romaji: 'tomodachi' },
  { hiragana: 'すいか', romaji: 'suika' },
  { hiragana: 'せかい', romaji: 'sekai' },
  { hiragana: 'たいよう', romaji: 'taiyou' },
  { hiragana: 'ほしぞら', romaji: 'hoshizora' },
  { hiragana: 'きょうりゅう', romaji: 'kyouryuu' },
  { hiragana: 'たんじょうび', romaji: 'tanjoubi' },
  { hiragana: 'しんかんせん', romaji: 'shinkansen' },
  { hiragana: 'おいしい', romaji: 'oishii' },
  { hiragana: 'うみべ', romaji: 'umibe' },
  { hiragana: 'やまのぼり', romaji: 'yamanobori' },
  { hiragana: 'でんしゃ', romaji: 'densha' }
];

const timeEl = document.getElementById('time');
const scoreEl = document.getElementById('score');
const missEl = document.getElementById('miss');
const hiraganaEl = document.getElementById('hiragana');
const romajiEl = document.getElementById('romaji');
const inputEl = document.getElementById('input');
const startBtn = document.getElementById('start');
const restartBtn = document.getElementById('restart');
const dialog = document.getElementById('result');
const progressBar = document.getElementById('progress-bar');

let remaining = 60;
let score = 0;
let miss = 0;
let current;
let timer;
let playing = false;

function nextWord() {
  current = words[Math.floor(Math.random() * words.length)];
  hiraganaEl.textContent = current.hiragana;
  romajiEl.textContent = current.romaji;
  inputEl.value = '';
  progressBar.style.width = '0%';
}

function startGame() {
  remaining = 60;
  score = 0;
  miss = 0;
  playing = true;
  timeEl.textContent = remaining;
  scoreEl.textContent = score;
  missEl.textContent = miss;
  startBtn.disabled = true;
  inputEl.disabled = false;
  nextWord();
  inputEl.focus();

  timer = setInterval(() => {
    remaining--;
    timeEl.textContent = remaining;
    progressBar.style.width = `${((60 - remaining) / 60) * 100}%`;
    if (remaining <= 0) endGame();
  }, 1000);
}

function endGame() {
  if (!playing) return;
  playing = false;
  clearInterval(timer);
  inputEl.disabled = true;
  startBtn.disabled = false;
  document.getElementById('final-score').textContent = score;
  document.getElementById('final-miss').textContent = miss;
  dialog.showModal();
}

inputEl.addEventListener('input', () => {
  if (!playing) return;

  const typed = inputEl.value.toLowerCase();
  if (typed === current.romaji) {
    score++;
    scoreEl.textContent = score;
    nextWord();
  } else if (current.romaji.startsWith(typed)) {
    const ratio = typed.length / current.romaji.length;
    progressBar.style.width = `${Math.min(ratio * 100, 100)}%`;
  } else {
    miss++;
    missEl.textContent = miss;
    inputEl.value = '';
    progressBar.style.width = '0%';
  }
});

startBtn.addEventListener('click', startGame);
restartBtn.addEventListener('click', () => {
  dialog.close();
  startGame();
});
