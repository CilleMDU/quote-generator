"use strict";

const getDisplayQuoteBtn = document.getElementById("displayQuoteBtn");
const quoteDisplay = document.getElementById("quotes");

const quotes = [
  {
    from: "Hades, Hercules",
    quote: "Oh please. He's a GUY!",
  },
  {
    from: "Queen of Hearts, Alice in Wonderland",
    quote: "Off with her head!",
  },
  {
    from: "Ursula, The Little Mermaid",
    quote: "Life's full of tough choices, isn't it?",
  },
  {
    from: "Evil Queen, Snow White",
    quote: "Magic mirror on the wall, who is the fairest one of all",
  },
  {
    from: "Maleficent, Sleeping Beauty",
    quote: "You poor, simple fools. Thinking you could defeat me. ME, the mistress of all evil",
  },
];

function getRandomQuote(){
    if(quotes.length === 0){
        return{quote: "No quotes available", from: "dev"};
    }
    const randomIndex = Math.floor(Math.random()*quotes.length);
    return quotes[randomIndex];
};

function displayRandomQuotes(){
    const randomQuote = getRandomQuote();
    quoteDisplay.innerHTML = `"${randomQuote.quote}" <br> <span class="from">- ${randomQuote.from}</span>`;
};

getDisplayQuoteBtn.addEventListener("click", displayRandomQuotes);