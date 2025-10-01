const newsDiv = document.getElementById("news");
const spinner = document.getElementById("spinner");
const categorySelect = document.getElementById("categorySelect");

// Restore last selected category from sessionStorage
const lastCategory = sessionStorage.getItem("lastCategory");
if(lastCategory){
  categorySelect.value = lastCategory;
}

// --- PROMISE: fetch top headlines ---
function fetchTopHeadlines(){
  spinner.textContent = "Loading top headlines...";
  // Using a free mock API (JSON placeholder) to simulate NewsAPI
  fetch("https://api.sampleapis.com/futurama/episodes") // mock JSON
    .then(res => res.json())
    .then(data => {
      spinner.textContent = "";
      renderNews(data.slice(0, 10)); // show first 10 as top headlines
    })
    .catch(err => {
      spinner.textContent = "";
      newsDiv.innerHTML = `<p style="color:red;">Failed to fetch news: ${err}</p>`;
    });
}

// --- ASYNC/AWAIT: fetch filtered news ---
async function fetchFilteredNews(category){
  spinner.textContent = "Loading " + category + " news...";
  try {
    // Using the same mock API, filtering by category is simulated
    const res = await fetch("https://api.sampleapis.com/futurama/episodes");
    const data = await res.json();
    spinner.textContent = "";
    const filtered = data.filter((_,i)=>i<10); // just first 10 for demo
    renderNews(filtered);
  } catch(err){
    spinner.textContent = "";
    newsDiv.innerHTML = `<p style="color:red;">Error fetching news: ${err}</p>`;
  }
}

// Render news cards
function renderNews(newsArray){
  newsDiv.innerHTML = "";
  newsArray.forEach(item => {
    const card = document.createElement("div");
    card.classList.add("news-card");
    card.innerHTML = `
      <h3>${item.title}</h3>
      <img src="${item.thumbnail}" alt="News Image">
      <p>${item.desc || item.synopsis || "No description available."}</p>
      <a href="${item.url || '#'}" target="_blank">Read more</a>
    `;
    newsDiv.appendChild(card);
  });
}

// Handle category change
function changeCategory(){
  const category = categorySelect.value;
  sessionStorage.setItem("lastCategory", category);
  fetchFilteredNews(category);
}

// Initial load
fetchTopHeadlines();