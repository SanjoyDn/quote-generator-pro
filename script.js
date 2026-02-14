const quotes = [
  { text: "Stay hungry, stay foolish.", author: "Steve Jobs" },
  { text: "Dream big and dare to fail.", author: "Norman Vaughan" },
  { text: "Success is not final, failure is not fatal.", author: "Winston Churchill" },
  { text: "Do one thing every day that scares you.", author: "Eleanor Roosevelt" },
  { text: "Turn your wounds into wisdom.", author: "Oprah Winfrey" },
  { text: "The future depends on what you do today.", author: "Mahatma Gandhi" },
  { text: "Push yourself because no one else will.", author: "Unknown" },
  { text: "Great things never come from comfort zones.", author: "Unknown" },
  { text: "Don't watch the clock; do what it does. Keep going.", author: "Sam Levenson" },
  { text: "Believe in yourself.", author: "Unknown" },
  { text: "Everything you can imagine is real.", author: "Pablo Picasso" },
  { text: "What we think, we become.", author: "Buddha" },
  { text: "Happiness depends upon ourselves.", author: "Aristotle" }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.getElementById("author");
const generateBtn = document.getElementById("generate-btn");
const apiBtn = document.getElementById("api-btn");
const copyBtn = document.getElementById("copy-btn");
const themeToggle = document.getElementById("theme-toggle");
const clickSound = document.getElementById("click-sound");
const quoteBox = document.querySelector(".quote-box");

function playSound(){
  clickSound.currentTime = 0;
  clickSound.play();
}

function generateQuote() {
  playSound();
  quoteBox.style.opacity = 0;

  setTimeout(() => {
    const random = Math.floor(Math.random() * quotes.length);
    quoteElement.textContent = `"${quotes[random].text}"`;
    authorElement.textContent = `– ${quotes[random].author}`;
    quoteBox.style.opacity = 1;
  }, 300);
}

/* ✅ WORKING API VERSION */
async function fetchApiQuote(){
  playSound();
  quoteElement.textContent = "Loading...";
  authorElement.textContent = "";

  try {
    const response = await fetch(
      "https://api.allorigins.win/get?url=" +
      encodeURIComponent("https://zenquotes.io/api/random")
    );

    const data = await response.json();
    const parsed = JSON.parse(data.contents);

    quoteElement.textContent = `"${parsed[0].q}"`;
    authorElement.textContent = `– ${parsed[0].a}`;
  }
  catch(error){
    quoteElement.textContent = "Failed to fetch quote. Try again.";
    authorElement.textContent = "";
  }
}

function copyQuote(){
  const text = `${quoteElement.textContent} ${authorElement.textContent}`;
  navigator.clipboard.writeText(text);
  alert("Copied!");
}

function toggleTheme(){
  document.body.classList.toggle("dark");
  themeToggle.textContent =
    document.body.classList.contains("dark") ? "☀" : "🌙";
}

generateBtn.addEventListener("click", generateQuote);
apiBtn.addEventListener("click", fetchApiQuote);
copyBtn.addEventListener("click", copyQuote);
themeToggle.addEventListener("click", toggleTheme);
