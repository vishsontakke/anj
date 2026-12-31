const FRIENDSHIP_START_YEAR = 2026;
const FRIENDSHIP_START_MONTH = 10; // November; JavaScript months are zero-based.
const FRIENDSHIP_START_DAY = 17;
const FRIENDSHIP_START_HOUR = 19;
const FRIENDSHIP_START_MINUTE = 23;

// The Date constructor uses the visitor's local timezone, as requested.
const friendshipStart = new Date(
  FRIENDSHIP_START_YEAR,
  FRIENDSHIP_START_MONTH,
  FRIENDSHIP_START_DAY,
  FRIENDSHIP_START_HOUR,
  FRIENDSHIP_START_MINUTE,
  0
);

const $ = (selector) => document.querySelector(selector);

function updateFriendshipTimer() {
  const now = new Date();
  let elapsed = Math.max(0, now.getTime() - friendshipStart.getTime());
  const totalSeconds = Math.floor(elapsed / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  $('#days').textContent = days.toLocaleString();
  $('#hours').textContent = String(hours).padStart(2, '0');
  $('#minutes').textContent = String(minutes).padStart(2, '0');
  $('#seconds').textContent = String(seconds).padStart(2, '0');
}
updateFriendshipTimer();
setInterval(updateFriendshipTimer, 1000);

// Small ambient particles; generated once and kept lightweight.
const particleField = $('#particleField');
for (let i = 0; i < 24; i += 1) {
  const particle = document.createElement('span');
  particle.className = 'particle';
  particle.style.left = `${(i * 37 + 11) % 100}%`;
  particle.style.top = `${(i * 61 + 7) % 100}%`;
  particle.style.animationDelay = `${(i % 8) * -1.3}s`;
  particle.style.animationDuration = `${9 + (i % 6) * 2}s`;
  particleField.appendChild(particle);
}

// Reveal sections as they enter the viewport.
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Animate the story's connecting line based on scroll progress through the timeline.
const timeline = document.querySelector('.timeline');
const timelineProgress = $('#timelineProgress');
function updateTimelineProgress() {
  if (!timeline || !timelineProgress) return;
  const rect = timeline.getBoundingClientRect();
  const viewport = window.innerHeight;
  const travelled = viewport * 0.72 - rect.top;
  const progress = Math.max(0, Math.min(1, travelled / (rect.height - viewport * 0.2)));
  timelineProgress.style.height = `${progress * 100}%`;
}
window.addEventListener('scroll', updateTimelineProgress, { passive: true });
updateTimelineProgress();

// Five playful questions. The response is deliberately light-hearted and non-judgmental.
const quizQuestions = [
  { q: 'Who is more dramatic?', options: ['Me, obviously', 'You. Don’t argue.', 'Both. It’s a talent.'], reactions: ['A confident answer. Suspicious.', 'Bold accusation. We respect it.', 'The only scientifically valid answer.'] },
  { q: 'Who gets angry first?', options: ['Me 😇', 'You 😤', 'Whoever is hungry'], reactions: ['Self-awareness. Rare and beautiful.', 'Pointing fingers already?', 'Finally, someone understands the real issue.'] },
  { q: 'Who sends the most random messages?', options: ['Me 📲', 'You 📲', 'Our thumbs are equally chaotic'], reactions: ['Your chat history agrees.', 'The evidence is overwhelming.', 'A shared talent. A shared problem.'] },
  { q: 'Who says “I’m fine” when clearly not fine?', options: ['Me 🙂', 'You 🙂', 'Both. Oscar-worthy acting.'], reactions: ['The performance deserves an award.', 'We see through the act.', 'Two dramatic legends.'] },
  { q: 'Who would survive longer without talking to the other?', options: ['Me. Easy.', 'You. Maybe.', 'Neither. We’d last 11 minutes.'], reactions: ['Sure. We’ll believe that.', 'That “maybe” is doing a lot of work.', 'Eleven minutes is generous.'] }
];
let quizIndex = 0;
const quizAnswers = [];
const questionText = $('#questionText');
const quizOptions = $('#quizOptions');
const quizFeedback = $('#quizFeedback');
const nextQuestion = $('#nextQuestion');
const quizProgress = $('#quizProgress');
const questionCount = $('#questionCount');
const quizResult = $('#quizResult');

function renderQuestion() {
  const item = quizQuestions[quizIndex];
  questionText.textContent = item.q;
  questionCount.textContent = `QUESTION ${String(quizIndex + 1).padStart(2, '0')} / 05`;
  quizProgress.style.width = `${((quizIndex + 1) / quizQuestions.length) * 100}%`;
  quizFeedback.textContent = 'Choose wisely. Your reputation is at stake.';
  nextQuestion.hidden = true;
  quizOptions.hidden = false;
  quizOptions.innerHTML = '';
  item.options.forEach((option, index) => {
    const button = document.createElement('button');
    button.className = 'quiz-option';
    button.type = 'button';
    button.textContent = option;
    button.addEventListener('click', () => {
      if (quizAnswers[quizIndex] !== undefined) return;
      quizAnswers[quizIndex] = index;
      [...quizOptions.children].forEach((choice) => { choice.disabled = true; });
      button.style.borderColor = '#d9a0ba';
      button.style.background = '#fff0f5';
      quizFeedback.textContent = item.reactions[index];
      nextQuestion.hidden = false;
    });
    quizOptions.appendChild(button);
  });
}
if (nextQuestion && questionText && quizOptions && quizFeedback && quizProgress && questionCount && quizResult) {
  nextQuestion.addEventListener('click', () => {
    quizIndex += 1;
    if (quizIndex >= quizQuestions.length) {
      quizOptions.hidden = true;
      questionText.hidden = true;
      questionCount.textContent = 'TEST COMPLETE';
      quizFeedback.hidden = true;
      nextQuestion.hidden = true;
      quizResult.hidden = false;
      quizProgress.style.width = '100%';
    } else renderQuestion();
  });
  $('#restartQuiz')?.addEventListener('click', () => {
    quizIndex = 0;
    quizAnswers.length = 0;
    questionText.hidden = false;
    quizFeedback.hidden = false;
    quizResult.hidden = true;
    renderQuestion();
  });
  renderQuestion();
}

// Typewriter appreciation note, triggered only when the letter is in view.
const letterCopy = `Yrrr... Anjuuu... It's been a month since I msg you for the first time. 🥲

I don't know why I feel so attached to you. I've always tried to push away any kind of emotional attachment, but I don't know why, this time I was just like... let it be. 🫠

But one thing I really want to say is that I genuinely love you, Anjuuuuu ❤️💖💜... I enjoy talking to you a lot.`;
const letterText = $('#letterText');
let letterStarted = false;
const letterObserver = new IntersectionObserver((entries) => {
  if (entries.some((entry) => entry.isIntersecting) && !letterStarted) {
    letterStarted = true;
    let index = 0;
    const typeNext = () => {
      if (index < letterCopy.length) {
        letterText.textContent += letterCopy[index];
        index += 1;
        setTimeout(typeNext, letterCopy[index - 1] === '\n' ? 230 : 22);
      }
    };
    typeNext();
    letterObserver.disconnect();
  }
}, { threshold: 0.35 });
letterObserver.observe(letterText);

// Future memories button.
$('#memoryButton').addEventListener('click', () => {
  $('#memoryMessage').textContent = 'Deal! But remember, you cannot unsubscribe from this friendship. 😂';
  $('#memoryButton').textContent = 'Friendship contract accepted ✓';
  $('#memoryButton').disabled = true;
});

// Secret surprise: accessible modal, confetti, Escape key and focus handling.
const modal = $('#surpriseModal');
const secretButton = $('#secretButton');
const closeModal = $('#closeModal');
const modalOkay = $('#modalOkay');
let previousFocus = null;
let portraitScriptLoading = false;
function launchConfetti() {
  const fragments = ['♥', '✦', '✧', '●', '◆'];
  for (let i = 0; i < 48; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'confetti-piece';
    piece.textContent = fragments[i % fragments.length];
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.color = ['#df91b0', '#b8a7e6', '#efc29f', '#c9a5c5'][i % 4];
    piece.style.setProperty('--drift', `${Math.random() * 180 - 90}px`);
    piece.style.setProperty('--fall-time', `${2.5 + Math.random() * 2.5}s`);
    document.body.appendChild(piece);
    window.setTimeout(() => piece.remove(), 5200);
  }
}
function openSurprise() {
  previousFocus = document.activeElement;
  modal.hidden = false;
  closeModal.focus();
  if (window.startAsciiPortrait) {
    window.startAsciiPortrait();
  } else if (!portraitScriptLoading) {
    portraitScriptLoading = true;
    const portraitScript = document.createElement('script');
    portraitScript.src = 'animated-ascii.js';
    portraitScript.onload = () => {
      portraitScriptLoading = false;
      if (!modal.hidden) window.startAsciiPortrait?.();
    };
    portraitScript.onerror = () => {
      portraitScriptLoading = false;
      const toast = $('#toast');
      toast.textContent = 'The portrait surprise could not load. Please check the portrait files and try again.';
      toast.hidden = false;
    };
    document.body.appendChild(portraitScript);
  }
  launchConfetti();
}
function hideSurprise() {
  window.stopAsciiPortrait?.();
  modal.hidden = true;
  if (previousFocus) previousFocus.focus();
  window.setTimeout(showNewYearIfDue, 0);
}
secretButton?.addEventListener('click', openSurprise);
closeModal.addEventListener('click', hideSurprise);
modalOkay?.addEventListener('click', hideSurprise);
modal.addEventListener('click', (event) => { if (event.target === modal) hideSurprise(); });
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !modal.hidden) hideSurprise();
});

// Reveal the New Year greeting at midnight in the visitor's local timezone.
const newYearModal = $('#newYearModal');
const newYearTarget = new Date(2027, 0, 1);
const newYearEnd = new Date(2027, 0, 2);
const newYearSeenKey = 'anj-new-year-2027-seen';
const newYearPreview = new URLSearchParams(window.location.search).get('previewNewYear') === '1';
const closeNewYearButton = $('#closeNewYear');
let newYearPreviousFocus = null;
function launchNewYearConfetti() {
  const symbols = ['✦', '✧', '♡', '•', '✳'];
  const colors = ['#e4a4bf', '#d4b8ec', '#e8c98b', '#fff'];
  for (let i = 0; i < 48; i += 1) {
    const piece = document.createElement('span');
    piece.className = 'new-year-confetti';
    piece.setAttribute('aria-hidden', 'true');
    piece.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    piece.style.left = `${Math.random() * 100}vw`;
    piece.style.setProperty('--confetti-color', colors[i % colors.length]);
    piece.style.setProperty('--confetti-size', `${10 + Math.random() * 15}px`);
    piece.style.setProperty('--confetti-duration', `${3.5 + Math.random() * 3}s`);
    piece.style.setProperty('--confetti-drift', `${Math.random() * 160 - 80}px`);
    piece.style.setProperty('--confetti-spin', `${Math.random() * 540 - 270}deg`);
    piece.addEventListener('animationend', () => piece.remove(), { once: true });
    document.body.appendChild(piece);
  }
}
function hideNewYearGreeting() {
  newYearModal.hidden = true;
  document.body.classList.remove('new-year-open');
  if (newYearPreviousFocus?.isConnected) newYearPreviousFocus.focus();
}
function showNewYearIfDue() {
  const now = new Date();
  if (!newYearPreview && (now < newYearTarget || now >= newYearEnd || localStorage.getItem(newYearSeenKey) === 'true')) return;
  if (!modal.hidden) {
    window.setTimeout(showNewYearIfDue, 1000);
    return;
  }

  if (!newYearPreview) localStorage.setItem(newYearSeenKey, 'true');
  newYearPreviousFocus = document.activeElement;
  newYearModal.hidden = false;
  document.body.classList.add('new-year-open');
  closeNewYearButton.focus();
  launchNewYearConfetti();
}
closeNewYearButton.addEventListener('click', hideNewYearGreeting);
$('#newYearOkay').addEventListener('click', hideNewYearGreeting);
newYearModal.addEventListener('click', (event) => {
  if (event.target === newYearModal) hideNewYearGreeting();
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !newYearModal.hidden) hideNewYearGreeting();
});
if (newYearPreview || new Date() >= newYearTarget) {
  showNewYearIfDue();
} else {
  window.setTimeout(showNewYearIfDue, newYearTarget.getTime() - Date.now());
}
