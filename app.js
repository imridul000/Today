
const newsCategories = {

  local: {
    title: "Local News",
    items: [
      ["Malda News", "Malda West Bengal latest news"],
      ["Raiganj News", "Raiganj latest news"],
      ["Uttar Dinajpur", "Uttar Dinajpur latest news"],
      ["North Bengal", "North Bengal latest news"]
    ]
  },

  westbengal: {
    title: "West Bengal News",
    items: [
      ["Kolkata News", "Kolkata latest news"],
      ["West Bengal Headlines", "West Bengal latest news"],
      ["Government Updates", "West Bengal government notifications"]
    ]
  },

  india: {
    title: "India News",
    items: [
      ["National Headlines", "India latest news"],
      ["Politics", "India politics latest news"],
      ["Business", "India business latest news"],
      ["Sports", "India sports latest news"]
    ]
  },

  world: {
    title: "World News",
    items: [
      ["Global Headlines", "world latest news"],
      ["Asia News", "Asia latest news"],
      ["International Politics", "international politics news"]
    ]
  },

  education: {
    title: "Education News",
    items: [
      ["School Education", "India school education news"],
      ["WBBSE Updates", "WBBSE latest notifications"],
      ["WBCHSE Updates", "WBCHSE latest notifications"],
      ["Exam Results", "West Bengal examination results"]
    ]
  },

  technology: {
    title: "Technology News",
    items: [
      ["Artificial Intelligence", "AI latest news"],
      ["Android Updates", "Android latest news"],
      ["Technology Headlines", "technology latest news"]
    ]
  },

  viral: {
    title: "Viral Trends",
    items: [
      ["Google Trending", "India trending topics today"],
      ["Viral Videos", "India viral videos today"],
      ["Facebook Public Posts", "trending public Facebook posts India"]
    ]
  }

};

function showNews(category, button) {

  const data = newsCategories[category];

  document.getElementById("heading").textContent =
    data.title;

  const container = document.getElementById("cards");

  container.innerHTML = "";

  data.items.forEach(item => {

    const title = item[0];
    const query = item[1];

    const card = document.createElement("div");
    card.className = "card";

    const tag = document.createElement("span");
    tag.className = "tag";
    tag.textContent = "LATEST UPDATES";

    const heading = document.createElement("h3");
    heading.textContent = title;

    const link = document.createElement("a");
    link.href =
      "https://news.google.com/search?q=" +
      encodeURIComponent(query) +
      "&hl=en-IN&gl=IN&ceid=IN:en";

    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = "Explore news →";

    card.appendChild(tag);
    card.appendChild(heading);
    card.appendChild(link);

    container.appendChild(card);

  });

  document.querySelectorAll("nav button").forEach(btn => {
    btn.classList.remove("active");
  });

  if (button) {
    button.classList.add("active");
  }

}

function searchNews() {

  const query =
    document.getElementById("search").value.trim();

  if (query === "") {
    alert("Please enter a search term.");
    return;
  }

  window.open(
    "https://news.google.com/search?q=" +
    encodeURIComponent(query) +
    "&hl=en-IN&gl=IN&ceid=IN:en",
    "_blank"
  );

}

// Load local news when the app opens
showNews("local", document.querySelector("nav button"));
