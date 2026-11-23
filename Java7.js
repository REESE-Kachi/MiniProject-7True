function JavaButton() {
    const places = document.querySelectorAll('.extra-place');
    const showMoreButton = document.getElementById('show-more');
    const shouldShowPlaces = showMoreButton.getAttribute('aria-expanded') !== 'true';

    places.forEach((place) => {
        place.classList.toggle('is-visible', shouldShowPlaces);
    });

    showMoreButton.setAttribute('aria-expanded', String(shouldShowPlaces));
    showMoreButton.textContent = shouldShowPlaces ? 'Show Less' : 'Show More';
}

function toggleGallery(button) {
    const gallery = button.nextElementSibling;
    const shouldShowGallery = gallery.hidden;

    gallery.hidden = !shouldShowGallery;
    button.setAttribute('aria-expanded', String(shouldShowGallery));
    button.textContent = shouldShowGallery ? 'Hide Gallery' : 'Show Gallery';
}

function toggleTheme() {
    const isDark = localStorage.getItem('theme') !== 'dark';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    applyTheme(isDark);
}

function applyTheme(isDark) {
    document.body.classList.toggle('dark-mode', isDark);
}

applyTheme(localStorage.getItem('theme') === 'dark');
