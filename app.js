


// --- Elements Selection ---
const newsContainer = document.querySelector("#news");
const searchInput = document.querySelector("#searchBarSection");
const searchBtn = document.querySelector(".btn");
const currentCategoryLabel = document.querySelector("#newsName");



// navbar search 
let pakistan = document.getElementById("Pakistan");
let local = document.getElementById("Local");
let business = document.getElementById("Business");
let technology = document.getElementById("Technology");
let entertainment = document.getElementById("Entertainment");
let sports = document.getElementById("Sports")

const API_KEY = `61ba444978034f3dae45fec16542c85a`;

// 1. Fetch News Function: Topic ke mutabiq data lata hai

function fetchNews(topic) {
    // UI par current topic update karein
    currentCategoryLabel.textContent = topic;

    const url = `https://newsapi.org/v2/everything?q=${topic}&apiKey=${API_KEY}`;

    fetch(url)
        .then(response => response.json())
        .then(data => renderNewsCards(data)) // Data milne par cards banao
        .catch(error => console.error("Error fetching news:", error));
}

// 2. Render Function: Data ko HTML cards mein badalta hai

function renderNewsCards(data) {
    // Purani news saaf karein
    newsContainer.innerHTML = "";

    const articles = data.articles ? data.articles.slice(0, 52) : [];

    articles.forEach(article => {
        const { urlToImage, title, description, publishedAt } = article;

        // Fallback checks (Agar data missing ho)
        const imageSource = urlToImage ? urlToImage : "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQoBAeYwmKevvqaidagwfKDT6UXrei3kiWYlw&s"
        const shortTitle = title ? title.slice(0, 25) + "..." : "No Title Available";
        const shortDesc = description ? description.slice(0, 100) + "..." : "No description available.";
        const dateString = new Date(publishedAt).toDateString();

        // Card Template
        const cardHTML = `
            <div class="card mt-4" style="width: 20rem; overflow: hidden; display: flex; flex-direction: column;">
                <div style="height: 200px; overflow: hidden;">
                    <img src="${imageSource}" class="card-img-top newsCardImage" alt="news" style="height: 100%; object-fit: cover;">
                </div>
                <div class="card-body d-flex flex-column" style="flex: 1;">
                    <h5 class="card-title">${shortTitle}</h5>
                    <p class="card-text" style="flex-grow: 1;">${shortDesc}</p>
                    <div class="btn btn-light mt-auto" style="cursor: default; border: 1px solid #ddd;">
                        ${dateString}
                    </div>
                </div>
            </div>
        `;

        newsContainer.innerHTML += cardHTML;
    });
}

// 3. Event Listeners

// Page load hote hi default news (Pakistan) dikhao
window.addEventListener("load", () => {
    fetchNews("Pakistan");
});

// Search button par click karne ka logic
searchBtn.addEventListener("click", () => {
    const userInput = searchInput.value.trim();

    if (userInput === "") {
        alert("Please enter a search topic!");
    } else {
        fetchNews(userInput);
        searchInput.value = ""; // Search ke baad input clear kar dein
    }
});


pakistan.addEventListener("click", ()=>{
     fetchNews("Pakistan");
})
local.addEventListener("click", ()=>{
     fetchNews("Local");
    
})
business.addEventListener("click", ()=>{
     fetchNews("business");
    
})
technology.addEventListener("click", ()=>{
     fetchNews("technology");
    
})
entertainment.addEventListener("click", ()=>{
     fetchNews("entertainment");
    
})
sports.addEventListener("click", ()=>{
     fetchNews("sports");
    
})