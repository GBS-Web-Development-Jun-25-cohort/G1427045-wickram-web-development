const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const attractionCards = document.querySelectorAll(".attraction-card");
 
function filterAttractions() {
    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
 
    attractionCards.forEach(function (card) {
        const matchesSearch = card.textContent.toLowerCase().includes(searchText);
        const matchesCategory =
            selectedCategory === "all" ||
            card.dataset.category === selectedCategory;
 
        card.style.display = matchesSearch && matchesCategory ? "" : "none";
    });
}
 
if (searchInput && categoryFilter) {
    searchInput.addEventListener("input", filterAttractions);
    categoryFilter.addEventListener("change", filterAttractions);
}

const detailsButtons = document.querySelectorAll(".details-btn");
 
detailsButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const details = button.nextElementSibling;
        details.hidden = !details.hidden;
 
        button.textContent = details.hidden
            ? "View Details"
            : "Hide Details";
    });
});

const favouriteButtons = document.querySelectorAll(".favourite-btn");
 
favouriteButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        const card = button.closest(".attraction-card");
        const favourites = JSON.parse(localStorage.getItem("favourites")) || [];
 
        const place = {
            id: button.dataset.id,
            name: card.querySelector("h2").textContent,
            description: card.querySelector("p").textContent,
            image: card.querySelector("img").getAttribute("src")
        };
 
        const alreadySaved = favourites.some(function (item) {
            return item.id === place.id;
        });
 
        if (!alreadySaved) {
            favourites.push(place);
            localStorage.setItem("favourites", JSON.stringify(favourites));
            button.textContent = "Added!";
        } else {
            button.textContent= "Already added!";
        }
    });
});

const savedFavourites = JSON.parse(localStorage.getItem("favourites")) || [];
favouriteButtons.forEach(function (button) {
    const isSaved = savedFavourites.some(function (place) {
        return place.id === button.dataset.id;
    });
 
    if (isSaved) {
        button.textContent = "Already added!";
    }
});
const favouriteCount = document.getElementById("favouriteCount");
const favouritesContainer = document.getElementById("favouritesContainer");
 
if (favouriteCount && favouritesContainer) {
    favouriteCount.textContent = savedFavourites.length;
 
    if (savedFavourites.length > 0) {
        favouritesContainer.innerHTML = savedFavourites.map(function (place) {
            return `
                <article class="attraction-card">
                    <img src="${place.image}" alt="${place.name}">
                    <h2>${place.name}</h2>
                    <p>${place.description}</p>
                    <button class="remove-favourite" data-id="${place.id}">Remove</button>
 
                </article>
            `;
        }).join("");
    }
}
const removeButtons = document.querySelectorAll(".remove-favourite");
 
removeButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        let favourites = JSON.parse(localStorage.getItem("favourites")) || [];
 
        favourites = favourites.filter(function (place) {
            return place.id !== button.dataset.id;
        });
 
        localStorage.setItem("favourites", JSON.stringify(favourites));
        location.reload();
    });
});

// Contact form validation
const contactForm = document.getElementById("contactForm");
 
if (contactForm) {
    contactForm.addEventListener("submit", function(event) {
        event.preventDefault();
 
        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();
 
        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
        } else {
            alert("Thank you! Your message has been received.");
            contactForm.reset();
        }
    });
}

// Homepage slideshow
const slides = document.querySelectorAll(".welcome-slideshow .slide");
 
if (slides.length > 1) {
    let currentSlide = 0;
 
    setInterval(function () {
        slides[currentSlide].classList.remove("active");
 
        currentSlide = (currentSlide + 1) % slides.length;
 
        slides[currentSlide].classList.add("active");
    }, 4000);
}