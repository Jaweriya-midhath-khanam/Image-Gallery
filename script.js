
const galleryItems = [...document.querySelectorAll('.gallery-item')];
const filterButtons = document.querySelectorAll('.filters button');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const counter = document.getElementById('image-counter');

const closeBtn = document.getElementById('close');
const prevBtn = document.getElementById('prev');
const nextBtn = document.getElementById('next');

let visibleItems = [...galleryItems];
let currentIndex = 0;

// Category filtering
filterButtons.forEach(button => {
    button.addEventListener('click', () => {

        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const category = button.dataset.filter;

        galleryItems.forEach(item => {
            item.style.display =
                category === 'all' ||
                item.dataset.category === category
                    ? 'block' : 'none';
        });

        visibleItems = galleryItems.filter(item =>
            item.style.display !== 'none'
        );
    });
});

// Open lightbox
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        visibleItems = galleryItems.filter(
            el => el.style.display !== 'none'
        );

        currentIndex = visibleItems.indexOf(item);
        showImage();
        lightbox.classList.add('show');
        document.body.style.overflow = 'hidden';
    });
});

// Display selected image
function showImage() {
    const img = visibleItems[currentIndex].querySelector('img');

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;

    counter.textContent =
        `${currentIndex + 1} / ${visibleItems.length}`;
}

// Next image
nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % visibleItems.length;
    showImage();
});

// Previous image
prevBtn.addEventListener('click', () => {
    currentIndex =
        (currentIndex - 1 + visibleItems.length) %
        visibleItems.length;

    showImage();
});

// Close lightbox
function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
}

closeBtn.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        closeLightbox();
    }
});

// Keyboard navigation
document.addEventListener('keydown', (event) => {
    if (!lightbox.classList.contains('show')) return;

    if (event.key === 'ArrowRight') nextBtn.click();
    if (event.key === 'ArrowLeft') prevBtn.click();
    if (event.key === 'Escape') closeLightbox();
});
