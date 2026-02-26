const api_url = "https://dummyjson.com/quotes/random";
const newQuote = document.querySelector(".newQuote");
const whatsapp = document.querySelector(".whatsappButton");
const quote = document.querySelector("#quote");
const author = document.querySelector("#author");

newQuote.addEventListener("click", () => {
    getquote(api_url);
});
whatsapp.addEventListener("click", () => {
    share();
});


async function getquote(url) {
    const response = await fetch(url);
    var data = await response.json();
    console.log(data);
    quote.innerHTML = data.quote;
    author.innerHTML = data.author;
}

getquote(api_url);

function share(){
    window.open(`https://api.whatsapp.com/send?text=${quote.innerHTML} --- by ${author.innerHTML}`,
         "Share to Whatsapp Widnow");
}