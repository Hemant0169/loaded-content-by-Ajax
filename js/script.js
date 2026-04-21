// GET THE REFERENCES
const container = document.querySelector('#main-content');
const links = document.querySelectorAll('nav ul li a');
let url = './partials/home.html'; // Default content

// FUNCTION TO LOAD CONTENT
const loadContent = (urlFeed) => {
    fetch(urlFeed)
        .then(response => {
            if (response.ok) return response.text();
            throw new Error('Network response was not ok.');
        })
        .then(data => {
            container.innerHTML = data;
        })
        .catch(error => {
            console.error('Error loading content:', error);
        });
};

// INITIAL CALL
loadContent(url);

// FUNCTION TO SELECT CONTENT
const selectContent = (event) => {
    event.preventDefault(); // Prevent page reload
    let urlFeed = event.target.getAttribute('href');
    loadContent(urlFeed);
};

// REGISTER LINKS FOR CLICK EVENT
links.forEach(link => {
    link.addEventListener('click', selectContent);
});