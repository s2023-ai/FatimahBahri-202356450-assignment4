/* ==========================================================
   api.js — Random inspirational quotes
   ========================================================== */

const QUOTE_URL = "https://dummyjson.com/quotes/random";

const quoteText = document.getElementById("quote-text");
const quoteAuthor = document.getElementById("quote-author");
const quoteButton = document.getElementById("quote-refresh");

/* Fallback quote shown if the API is unavailable */
const FALLBACK_QUOTE = {
  text: "Keep creating, keep learning, and keep moving forward.",
  author: "Fatimah Bahri"
};

/* ----------------------------------------------------------
   Fetches a random quote from the external API.
   Includes timeout, HTTP error checking, and data validation.
   ---------------------------------------------------------- */
async function fetchQuote() {
  const controller = new AbortController();

  const timeoutId = setTimeout(() => {
    controller.abort();
  }, 8000);

  try {
    const response = await fetch(QUOTE_URL, {
      signal: controller.signal
    });

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    if (!data.quote || !data.author) {
      throw new Error("Invalid quote data");
    }

    return {
      text: data.quote,
      author: data.author
    };
  } finally {
    clearTimeout(timeoutId);
  }
}

/* ----------------------------------------------------------
   Displays the quote safely using textContent.
   ---------------------------------------------------------- */
function showQuote(quote) {
  if (!quoteText || !quoteAuthor) {
    return;
  }

  quoteText.textContent = `“${quote.text}”`;
  quoteAuthor.textContent = `— ${quote.author}`;
}

/* ----------------------------------------------------------
   Displays a loading message while requesting the quote.
   ---------------------------------------------------------- */
function showLoadingState() {
  if (!quoteText || !quoteAuthor) {
    return;
  }

  quoteText.textContent = "Loading inspiration…";
  quoteAuthor.textContent = "";
}

/* ----------------------------------------------------------
   Loads a new quote when the page opens or when the visitor
   clicks the New Quote button.
   ---------------------------------------------------------- */
async function loadQuote() {
  if (!quoteText || !quoteAuthor || !quoteButton) {
    return;
  }

  quoteButton.disabled = true;
  showLoadingState();

  try {
    const quote = await fetchQuote();
    showQuote(quote);
  } catch (error) {
    console.error("Quote request failed:", error);

    showQuote(FALLBACK_QUOTE);
  } finally {
    quoteButton.disabled = false;
  }
}

/* ----------------------------------------------------------
   Connects the button to the API request and loads the first
   quote automatically.
   ---------------------------------------------------------- */
if (quoteText && quoteAuthor && quoteButton) {
  quoteButton.addEventListener("click", loadQuote);
  loadQuote();
}