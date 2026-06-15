let allPhotos = [];

document.addEventListener('DOMContentLoaded', () => {
    loadPhotos();
    setupEventListeners();
});

function setupEventListeners() {
    const searchInput = document.getElementById('searchInput');
    const modal = document.getElementById('modal');
    const closeBtn = document.querySelector('.close');

    searchInput.addEventListener('input', (e) => {
        filterPhotos(e.target.value);
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.add('hidden');
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.add('hidden');
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            modal.classList.add('hidden');
        }
    });
}

async function loadPhotos() {
    const gallery = document.getElementById('gallery');
    const loading = document.getElementById('loading');

    try {
        const response = await fetch('/api/photos');
        const photos = await response.json();
        allPhotos = photos;

        loading.style.display = 'none';
        renderPhotos(photos);
    } catch (error) {
        console.error('Error loading photos:', error);
        loading.textContent = 'Failed to load photos. Please refresh the page.';
    }
}

function renderPhotos(photos) {
    const gallery = document.getElementById('gallery');
    gallery.innerHTML = '';

    if (photos.length === 0) {
        gallery.innerHTML = '<div class="no-results">No photos found. Try a different search.</div>';
        return;
    }

    photos.forEach((photo, index) => {
        const card = document.createElement('div');
        card.className = 'photo-card';
        card.style.animationDelay = `${index * 0.1}s`;

        card.innerHTML = `
            <img src="${photo.url}" alt="${photo.title}" class="photo-image" loading="lazy">
            <div class="photo-info">
                <div class="photo-title">${photo.title}</div>
                <div class="photo-description">${photo.description}</div>
            </div>
        `;

        card.addEventListener('click', () => openModal(photo));
        gallery.appendChild(card);
    });
}

function filterPhotos(searchTerm) {
    const term = searchTerm.toLowerCase();

    const filtered = allPhotos.filter(photo =>
        photo.title.toLowerCase().includes(term) ||
        photo.description.toLowerCase().includes(term)
    );

    renderPhotos(filtered);
}

function openModal(photo) {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalDesc = document.getElementById('modalDesc');

    modalImg.src = photo.url;
    modalTitle.textContent = photo.title;
    modalDesc.textContent = photo.description;

    modal.classList.remove('hidden');
}
