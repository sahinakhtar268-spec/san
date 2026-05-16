const revealBtn = document.getElementById('revealBtn');
const surpriseBtn = document.getElementById('surpriseBtn');
const promiseEl = document.getElementById('promise');

const promises = [
  "I’ll be more patient with you. Always.",
  "I’ll listen first—then speak with love.",
  "I’ll protect your feelings like they’re precious—because they are.",
  "I’ll make it up to you with actions, not only words."
];


let idx = 0;

function typeLine(text){
  promiseEl.textContent = "";
  const safe = text;
  const chars = [...safe];
  let i = 0;

  const tick = () => {
    promiseEl.textContent += chars[i++];
    if(i < chars.length) requestAnimationFrame(() => setTimeout(tick, 12));
  };

  tick();
}

revealBtn.addEventListener('click', () => {
  const line = promises[idx % promises.length];
  idx++;
  typeLine("My promise: " + line);
});

surpriseBtn.addEventListener('click', () => {
  const lines = [
    "Come here… let me say it properly: I’m sorry, Sania. ❤️",
    "If you forgive me, I’ll keep choosing you—every day.",
    "Sania, you mean more than my pride. I want us to be okay."
  ];
  const line = lines[Math.floor(Math.random() * lines.length)];
  typeLine(line);
});

