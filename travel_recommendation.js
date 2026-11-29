const travelData = {
    countries: [
        {
            name: "Australia",
            cities: [
                {
                    name: "Sydney, Australia",
                    imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?auto=format&fit=crop&w=800&q=80",
                    description: "A vibrant harbor city known for its iconic Opera House, Harbour Bridge, and coastal lifestyle."
                },
                {
                    name: "Melbourne, Australia",
                    imageUrl: "https://images.unsplash.com/photo-1514395462725-fb4566210144?auto=format&fit=crop&w=800&q=80",
                    description: "Famous for its laneway street art, coffee culture, and lively arts scene."
                }
            ]
        },
        {
            name: "Japan",
            cities: [
                {
                    name: "Kyoto, Japan",
                    imageUrl: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
                    description: "Renowned for classical Buddhist temples, bamboo groves, and traditional wooden houses."
                },
                {
                    name: "Tokyo, Japan",
                    imageUrl: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
                    description: "A bustling metropolis blending neon-lit skyscrapers with historic shrines."
                }
            ]
        }
    ],
    temples: [
        {
            name: "Angkor Wat, Cambodia",
            imageUrl: "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?auto=format&fit=crop&w=800&q=80",
            description: "The largest religious monument in the world, celebrated for its intricate stonework and sunrise views."
        },
        {
            name: "Borobudur Temple, Indonesia",
            imageUrl: "https://images.unsplash.com/photo-1596402184320-417e7178b2cd?auto=format&fit=crop&w=800&q=80",
            description: "A ninth-century Mahayana Buddhist temple surrounded by lush hills and volcanic peaks."
        }
    ],
    beaches: [
        {
            name: "Bora Bora Beach, French Polynesia",
            imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
            description: "Crystal-clear turquoise lagoons, white sandy shores, and iconic overwater bungalows."
        },
        {
            name: "Whitehaven Beach, Australia",
            imageUrl: "https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=800&q=80",
            description: "Stretching along Whitsunday Island with pure silica white sand and swirling azure waters."
        },
        {
            name: "Navagio Beach, Greece",
            imageUrl: "https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80",
            description: "A dramatic cove framed by towering limestone cliffs and bright blue Aegean waters."
        }
    ]
};

const searchInput = document.getElementById("conditionInput");
const btnSearch = document.getElementById("btnSearch");
const btnClear = document.getElementById("btnClear");
const resultsContainer = document.getElementById("results");

function renderCards(items) {
    resultsContainer.innerHTML = "";

    if (!items || items.length === 0) {
        resultsContainer.innerHTML = "<p>No matching destinations found. Try searching for <strong>beach</strong>, <strong>temple</strong>, or a country like <strong>Australia</strong> or <strong>Japan</strong>.</p>";
        return;
    }

    items.forEach((item) => {
        const card = document.createElement("div");
        card.style.background = "#ffffff";
        card.style.borderRadius = "8px";
        card.style.overflow = "hidden";
        card.style.boxShadow = "0 2px 8px rgba(0, 0, 0, 0.12)";
        card.style.paddingBottom = "16px";

        card.innerHTML = `
            <img src="${item.imageUrl}" alt="${item.name}" style="width: 100%; height: 190px; object-fit: cover;">
            <h3 style="margin: 14px 16px 8px; color: #004d40;">${item.name}</h3>
            <p style="margin: 0 16px; color: #555; line-height: 1.5;">${item.description}</p>
        `;

        resultsContainer.appendChild(card);
    });
}

function handleSearch() {
    const query = searchInput.value.trim().toLowerCase();

    if (!query) {
        resultsContainer.innerHTML = "<p>Please enter a keyword such as <strong>beach</strong>, <strong>temple</strong>, or <strong>country</strong>.</p>";
        return;
    }

    if (query.includes("beach")) {
        renderCards(travelData.beaches);
        return;
    }

    if (query.includes("temple")) {
        renderCards(travelData.temples);
        return;
    }

    const matchedCountry = travelData.countries.find(
        (country) => country.name.toLowerCase().includes(query)
    );

    if (matchedCountry) {
        renderCards(matchedCountry.cities);
        return;
    }

    const cityMatches = [];
    travelData.countries.forEach((country) => {
        country.cities.forEach((city) => {
            if (city.name.toLowerCase().includes(query) || city.description.toLowerCase().includes(query)) {
                cityMatches.push(city);
            }
        });
    });

    renderCards(cityMatches);
}

function handleClear() {
    searchInput.value = "";
    resultsContainer.innerHTML = "";
}

btnSearch.addEventListener("click", handleSearch);
btnClear.addEventListener("click", handleClear);
searchInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        event.preventDefault();
        handleSearch();
    }
});
