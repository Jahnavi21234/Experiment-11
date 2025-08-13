const places = [
    {
        name: "Taj Mahal, India",
        image: "https://upload.wikimedia.org/wikipedia/commons/d/da/Taj-Mahal.jpg",
        description: "A stunning marble mausoleum and one of the Seven Wonders of the World.",
        link: "https://en.wikipedia.org/wiki/Taj_Mahal"
    },
    {
        name: "Eiffel Tower, France",
        image: "https://upload.wikimedia.org/wikipedia/commons/a/a8/Tour_Eiffel_Wikimedia_Commons.jpg",
        description: "An iconic iron tower located in Paris, symbol of romance and architecture.",
        link: "https://en.wikipedia.org/wiki/Eiffel_Tower"
    },
    {
        name: "Great Wall of China",
        image: "https://upload.wikimedia.org/wikipedia/commons/6/6f/GreatWall_2004_Summer_4.jpg",
        description: "A massive ancient wall built to protect Chinese states from invasions.",
        link: "https://en.wikipedia.org/wiki/Great_Wall_of_China"
    }
];

const container = document.getElementById("places-container");

places.forEach(place => {
    const card = document.createElement("div");
    card.classList.add("place-card");

    card.innerHTML = `
        <img src="${place.image}" alt="${place.name}">
        <h2>${place.name}</h2>
        <p>${place.description}</p>
        <a href="${place.link}" target="_blank">More Info</a>
    `;

    container.appendChild(card);
});
