/**
 * Rayalaseema PG - MAIN JAVASCRIPT
 * 
 * This file contains all functionality for the website.
 * Handles modals, gallery, carousel, and user interactions.
 */

// Wait for DOM and data files to load
window.addEventListener('DOMContentLoaded', function() {
  // Initialize all components
  initBanners();
  initAmenities();
  initRooms();
  initGallery();
  initReviews();
  initCarouselDrag();
  initKeyboardNavigation();
});

// ============================================
// BANNER CAROUSEL FUNCTIONALITY
// ============================================
let currentBannerIndex = 0;
let bannerInterval;

function initBanners() {
  if (!window.CONFIG || !CONFIG.banners) return;

  const bannerCarousel = document.querySelector('.banner-carousel');
  const bannerDotsContainer = document.querySelector('.banner-dots');

  if (!bannerCarousel || !bannerDotsContainer) return;

  // Create banner slides
  CONFIG.banners.forEach((banner, index) => {
    const slide = document.createElement('div');
    slide.className = 'banner-slide' + (index === 0 ? ' active' : '');
    slide.style.backgroundImage = `url('${banner.image}')`;
    slide.style.backgroundSize = 'cover';
    slide.style.backgroundPosition = 'center';

    const overlay = document.createElement('div');
    overlay.className = 'banner-overlay';
    overlay.style.backgroundColor = banner.bgColor;

    const text = document.createElement('h2');
    text.className = 'banner-text';
    text.textContent = banner.text;

    // slide.appendChild(overlay);
    // slide.appendChild(text);
    slide.setAttribute('role', 'img');
    slide.setAttribute('aria-label', banner.text);  

    bannerCarousel.appendChild(slide);


    // Create dot
    const dot = document.createElement('span');
    dot.className = 'banner-dot' + (index === 0 ? ' active' : '');
    dot.onclick = () => showBanner(index);
    bannerDotsContainer.appendChild(dot);
  });

  startBannerRotation();
}

function showBanner(index) {
  const slides = document.querySelectorAll('.banner-slide');
  const dots = document.querySelectorAll('.banner-dot');

  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));

  if (slides[index]) slides[index].classList.add('active');
  if (dots[index]) dots[index].classList.add('active');

  currentBannerIndex = index;
}

function nextBanner() {
  if (!CONFIG.banners) return;
  currentBannerIndex = (currentBannerIndex + 1) % CONFIG.banners.length;
  showBanner(currentBannerIndex);
  resetBannerInterval();
}

function prevBanner() {
  if (!CONFIG.banners) return;
  currentBannerIndex = (currentBannerIndex - 1 + CONFIG.banners.length) % CONFIG.banners.length;
  showBanner(currentBannerIndex);
  resetBannerInterval();
}

function startBannerRotation() {
  bannerInterval = setInterval(() => {
    nextBanner();
  }, 5000);
}

function resetBannerInterval() {
  clearInterval(bannerInterval);
  bannerInterval = setTimeout(() => {
    startBannerRotation();
  }, 3000);
}


// ============================================
// AMENITIES SECTION
// ============================================
function initAmenities() {
  const amenitiesGrid = document.getElementById('amenitiesGrid');
  if (!amenitiesGrid || !window.DATA) return;
  
  window.DATA.amenitiesList.forEach(function(amenity) {
    const card = document.createElement('div');
    card.className = 'amenity-card';
    
    let iconHTML = '';
    if (amenity.type === 'svg') {
      iconHTML = getSVGIcon(amenity.icon);
    } else {
      iconHTML = `<div class="amenity-icon">${amenity.emoji}</div>`;
    }
    
    card.innerHTML = `
      ${iconHTML}
      <div class="amenity-name">${amenity.name}</div>
    `;
    amenitiesGrid.appendChild(card);
  });
}

function getSVGIcon(iconName) {
  const svgIcons = {
    wifi: `
      <div class="amenity-icon amenity-icon-svg">
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Simple WiFi Icon - Minimal Design -->
          
          <!-- Center dot -->
          <circle cx="32" cy="48" r="3" fill="#666666"/>
          
          <!-- Arc 1 - Innermost -->
          <path d="M 22 42 Q 22 34, 32 34 Q 42 34, 42 42" 
                stroke="#666666" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                fill="none"/>
          
          <!-- Arc 2 - Middle -->
          <path d="M 16 36 Q 16 22, 32 22 Q 48 22, 48 36" 
                stroke="#666666" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                fill="none"/>
          
          <!-- Arc 3 - Outermost -->
          <path d="M 10 30 Q 10 12, 32 12 Q 54 12, 54 30" 
                stroke="#666666" 
                stroke-width="2.5" 
                stroke-linecap="round" 
                fill="none"/>
        </svg>
      </div>
    `,
    refrigerator: `
      <div class="amenity-icon amenity-icon-svg">
        <svg viewBox="0 0 64 64" width="52" height="52" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Simple Refrigerator Icon - Minimal Design -->
          
          <!-- Main fridge body outline -->
          <rect x="18" y="8" width="28" height="48" rx="2" 
                stroke="#666666" 
                stroke-width="2.5" 
                fill="none"/>
          
          <!-- Division line between freezer and fridge -->
          <line x1="18" y1="26" x2="46" y2="26" 
                stroke="#666666" 
                stroke-width="2.5"/>
          
          <!-- Freezer handle -->
          <rect x="40" y="14" width="2" height="8" rx="1" 
                fill="#666666"/>
          
          <!-- Fridge handle -->
          <rect x="40" y="34" width="2" height="14" rx="1" 
                fill="#666666"/>
        </svg>
      </div>
    `
  };
  
  return svgIcons[iconName] || '';
}

// ============================================
// ROOMS SECTION
// ============================================
function initRooms() {
  const roomsContainer = document.getElementById('roomsContainer');
  if (!roomsContainer || !window.CONFIG) return;
  
  // Create Flat System Card
  const flatCard = createRoomCard('flat');
  roomsContainer.appendChild(flatCard);
  
  // Create Sharing System Card
  const sharingCard = createRoomCard('sharing');
  roomsContainer.appendChild(sharingCard);
}

function createRoomCard(type) {
  const config = window.CONFIG;
  const system = config.roomSystems[type];
  const prices = config.roomPrices[type];
  
  const card = document.createElement('div');
  card.className = 'room-system-card';
  
  let optionsHTML = '';
  prices.forEach(function(option) {
    const badgeHTML = option.badge ? `<span class="room-badge badge-${option.badge.toLowerCase()}">${option.badge}</span>` : '';
    optionsHTML += `
      <div class="room-v6-option" onclick="openModalWithOption('${type}', '${option.label}', '${option.price}')">
        ${badgeHTML}
        <span class="room-v6-label">${option.label}</span>
        <span class="room-v6-price">${option.price}</span>
      </div>
    `;
  });
  
  card.innerHTML = `
    <div class="room-section">
      <div class="room-v6-header">
        <div class="room-v6-icon">${system.icon}</div>
        <div>
          <h3 class="room-v6-title">${system.name}</h3>
          <p class="room-v6-desc">${system.description}</p>
        </div>
      </div>
      <div class="room-v6-options">
        ${optionsHTML}
      </div>
    </div>
  `;
  
  return card;
}


// ============================================
// NEARBY FUNCTIONALITY
// ============================================

function renderNearbySection() {
  const grid = document.getElementById('nearbyGrid');

  if (!window.DATA || !window.DATA.nearbyPlaces) {
    console.warn('Nearby data not found in DATA object.');
    return;
  }

  const places = window.DATA.nearbyPlaces;

  const cardsHTML = places.map(place => {
    const locationHTML = place.locations && place.locations.length
      ? `
        <div style="text-align: left; padding: 10px;">
          ${place.locations.map((loc, i) => `
            <p style="font-size: 12px; color: #8d8b8bff; margin: 4px 0;">
              ${i + 1}. ${loc}
            </p>
          `).join('')}
        </div>
      `
      : '';

    return `
      <div class="nearby-card">
        <div class="nearby-icon">${place.icon}</div>
        <h3>${place.title}</h3>
        <p>${place.text}</p>
        ${locationHTML}
      </div>
    `;
  }).join('');

  grid.innerHTML = cardsHTML;
}



document.addEventListener('DOMContentLoaded', renderNearbySection);


// ============================================
// MODAL FUNCTIONALITY
// ============================================
function openContactModal() {
  document.getElementById('modalOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
  document.getElementById('roomTypeSelect').value = '';
  document.getElementById('priceSelectGroup').style.display = 'none';
  document.getElementById('proceedBtn').disabled = true;
}

function openModalWithOption(roomType, label, price) {
  openContactModal();
  document.getElementById('roomTypeSelect').value = roomType;
  updatePriceOptions();
  
  const priceSelect = document.getElementById('priceSelect');
  const options = priceSelect.options;
  for (let i = 0; i < options.length; i++) {
    if (options[i].value) {
      const optionData = JSON.parse(options[i].value);
      if (optionData.label === label && optionData.price === price) {
        priceSelect.selectedIndex = i;
        document.getElementById('proceedBtn').disabled = false;
        showMiniGallery();  // ADD THIS LINE
        break;
      }
    }
  }
}

function closeContactModal() {
  document.getElementById('modalOverlay').classList.remove('active');
  document.body.style.overflow = 'auto';
}

function closeModalOnOverlay(event) {
  if (event.target === document.getElementById('modalOverlay')) {
    closeContactModal();
  }
}

function updatePriceOptions() {
  if (!window.CONFIG) return;
  
  const roomType = document.getElementById('roomTypeSelect').value;
  const priceSelectGroup = document.getElementById('priceSelectGroup');
  const priceSelect = document.getElementById('priceSelect');
  const proceedBtn = document.getElementById('proceedBtn');
  
  if (roomType) {
    priceSelectGroup.style.display = 'block';
    priceSelect.innerHTML = '<option value="">-- Choose a price --</option>';
    
    window.CONFIG.roomPrices[roomType].forEach(function(option) {
      const optionElement = document.createElement('option');
      optionElement.value = JSON.stringify(option);
      optionElement.textContent = option.label + ' - ' + option.price;
      priceSelect.appendChild(optionElement);
    });
    
    priceSelect.onchange = function() {
      proceedBtn.disabled = !priceSelect.value;
      showMiniGallery();
    };

  } else {
    priceSelectGroup.style.display = 'none';
    proceedBtn.disabled = true;
  }
}
// Function to show mini gallery based on selection
function showMiniGallery() {
    const roomTypeSelect = document.getElementById('roomTypeSelect');
    const priceSelect = document.getElementById('priceSelect');
    const miniGalleryContainer = document.getElementById('miniGalleryContainer');
    const miniGalleryGrid = document.getElementById('miniGalleryGrid');
    
    const roomType = roomTypeSelect.value;
    const priceSelectValue = priceSelect.value;
    
    // Hide gallery if no selection
    if (!roomType || !priceSelectValue) {
        miniGalleryContainer.style.display = 'none';
        return;
    }
    
    // Parse price data to get label
    let priceLabel = '';
    try {
        const priceData = JSON.parse(priceSelectValue);
        priceLabel = priceData.label || '';
    } catch (e) {
        priceLabel = priceSelectValue;
    }
    
    // Determine which tags to show
    let tagsToShow = ['Others']; // Always show Others
    
    if (roomType === 'flat') {
        if (priceLabel.includes('Flat Option 1')) {
            tagsToShow.push('Type 1');
        } else if (priceLabel.includes('Flat Option 2')) {
            tagsToShow.push('Type 2');
        } else if (priceLabel.includes('Flat Option 3')) {
            tagsToShow.push('Type 3');
        }
    } else if (roomType === 'sharing') {
        if (priceLabel.includes('Double')) {
            tagsToShow.push('Double Room');
        } else if (priceLabel.includes('Triple')) {
            tagsToShow.push('Triple Room');
        }
    }
    
    // Filter images by tags
    const filteredImages = window.CONFIG.galleryImages.filter(function(img) {
        return tagsToShow.includes(img.tag);
    });
    
    // Clear existing gallery
    miniGalleryGrid.innerHTML = '';
    
    // Maximum images to show before "+X more"
    const maxVisibleItems = 4; // 3 items
    const visibleImages = filteredImages.slice(0, maxVisibleItems);
    const remainingCount = filteredImages.length - maxVisibleItems;
    
    // Add images to gallery
    visibleImages.forEach(function(galleryItem, index) {
        const item = document.createElement('div');
        item.className = 'mini-gallery-item';
        item.style.cursor = 'pointer';
        
        const content = document.createElement('div');
        content.className = 'mini-gallery-item-content';
        
        // Check if it's a color code or image path
        if (galleryItem.image.startsWith('#')) {
            // Color code
            content.style.backgroundColor = galleryItem.image;
        } else {
            // Image file
            const img = document.createElement('img');
            img.src = galleryItem.image;
            img.alt = galleryItem.label;
            img.loading = 'lazy';
            img.style.width = '100%';
            img.style.height = '100%';
            img.style.objectFit = 'cover';
            content.appendChild(img);
        }
        
        // Add label (hidden on mobile via CSS)
        const label = document.createElement('div');
        label.className = 'mini-gallery-item-label';
        label.textContent = galleryItem.label;
        content.appendChild(label);
        
        // Add "+X more" overlay on last visible item if there are remaining images
        if (index === maxVisibleItems - 1 && remainingCount > 0) {
            const overlay = document.createElement('div');
            overlay.className = 'mini-gallery-overlay';
            overlay.textContent = `+${remainingCount}`;
            content.appendChild(overlay);
        }
        
        // Click handler to open lightbox
        item.onclick = function(e) {
            e.stopPropagation();
            openMiniGalleryLightbox(filteredImages, index);
        };

        
        item.appendChild(content);
        miniGalleryGrid.appendChild(item);
    });
    
    // Show gallery if there are images
    if (filteredImages.length > 0) {
        miniGalleryContainer.style.display = 'block';
    } else {
        miniGalleryContainer.style.display = 'none';
    }
}
// Mini gallery lightbox variables
let miniGalleryLightboxImages = [];
let miniGalleryLightboxIndex = 0;

// Open mini gallery in lightbox
function openMiniGalleryLightbox(images, index) {
    miniGalleryLightboxImages = images;
    miniGalleryLightboxIndex = index;
    updateMiniGalleryLightbox();
    document.getElementById('miniGalleryLightboxOverlay').classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close mini gallery lightbox
function closeMiniGalleryLightbox() {
    document.getElementById('miniGalleryLightboxOverlay').classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close on overlay click
function closeMiniGalleryLightboxOnOverlay(event) {
    if (event.target === document.getElementById('miniGalleryLightboxOverlay')) {
        closeMiniGalleryLightbox();
    }
}

// Navigate mini gallery lightbox
function navigateMiniGalleryLightbox(direction) {
    miniGalleryLightboxIndex = (miniGalleryLightboxIndex + direction + miniGalleryLightboxImages.length) % miniGalleryLightboxImages.length;
    updateMiniGalleryLightbox();
}

// Update mini gallery lightbox content
function updateMiniGalleryLightbox() {
    const image = miniGalleryLightboxImages[miniGalleryLightboxIndex];
    const lightboxImage = document.getElementById('miniGalleryLightboxImage');
    const lightboxCounter = document.getElementById('miniGalleryLightboxCounter');
    
    lightboxImage.innerHTML = '';
    
    if (image.image.startsWith('#')) {
        // Color code
        lightboxImage.style.backgroundColor = image.image;
        const label = document.createElement('span');
        label.className = 'lightbox-image-label';
        label.textContent = image.label;
        lightboxImage.appendChild(label);
    } else {
        // Image file
        lightboxImage.style.backgroundColor = 'transparent';
        const img = document.createElement('img');
        img.src = image.image;
        img.alt = image.label;
        img.style.maxWidth = '100%';
        img.style.maxHeight = '100%';
        img.style.objectFit = 'contain';
        lightboxImage.appendChild(img);
    }
    
    lightboxCounter.textContent = `${miniGalleryLightboxIndex + 1} / ${miniGalleryLightboxImages.length}`;
}

// Touch swipe for mini gallery lightbox
let miniGalleryTouchStartX = 0;
let miniGalleryTouchEndX = 0;

document.addEventListener('DOMContentLoaded', function() {
    const overlay = document.getElementById('miniGalleryLightboxOverlay');
    if (overlay) {
        overlay.addEventListener('touchstart', function(e) {
            miniGalleryTouchStartX = e.changedTouches[0].screenX;
        }, false);
        
        overlay.addEventListener('touchend', function(e) {
            miniGalleryTouchEndX = e.changedTouches[0].screenX;
            handleMiniGallerySwipe();
        }, false);
    }
});

function handleMiniGallerySwipe() {
    if (miniGalleryTouchEndX < miniGalleryTouchStartX - 50) {
        navigateMiniGalleryLightbox(1);
    }
    if (miniGalleryTouchEndX > miniGalleryTouchStartX + 50) {
        navigateMiniGalleryLightbox(-1);
    }
}


function proceedToWhatsApp() {
  if (!window.CONFIG) return;
  
  const roomType = document.getElementById('roomTypeSelect').value;
  const priceData = document.getElementById('priceSelect').value;
  
  if (!roomType || !priceData) {
    alert('Please select both room type and price option');
    return;
  }
  
  const selectedOption = JSON.parse(priceData);
  const roomTypeName = window.CONFIG.roomSystems[roomType].name;
  const message = `Hi! I am interested in booking a room at Rayalaseema PG.\n\nRoom Type: ${roomTypeName}\nOption: ${selectedOption.label}\nPrice: ${selectedOption.price}\n\nPlease share more details.`;
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${window.CONFIG.contact.whatsappNumber}?text=${encodedMessage}`;
  window.open(whatsappUrl, '_blank');
  closeContactModal();
}

// DIRECT WHATSAPP REDIRECT (Skip Modal)
function openContactModalDirect() {
  if (!window.CONFIG) return;
  
  const message = "Hi! I am interested in booking a room at Rayalseema PG. Please share more details.";
  const encodedMessage = encodeURIComponent(message);
  const whatsappUrl = `https://wa.me/${window.CONFIG.contact.whatsappNumber}?text=${encodedMessage}`;
  
  window.open(whatsappUrl, '_blank');
}


// ============================================
// GALLERY FUNCTIONALITY
// ============================================
let currentTabImages = [];
let currentLightboxIndex = 0;

function initGallery() {
  if (!window.CONFIG || !window.CONFIG.galleryImages) return;

  // Load all gallery images
  currentTabImages = window.CONFIG.galleryImages;
  renderGalleryGrid();
}

function renderGalleryGrid() {
  const grid = document.getElementById('galleryGrid');
  grid.innerHTML = '';

  const maxVisible = 4; // Show only first 4, rest go under "+X more"
  const visibleImages = currentTabImages.slice(0, maxVisible);
  const remainingCount = currentTabImages.length - maxVisible;

  visibleImages.forEach(function (image, index) {
    const item = document.createElement('div');
    item.className = 'gallery-item';
    item.onclick = function () {
      openLightbox(index);
    };
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View ${image.label}`);

    const placeholder = document.createElement('div');
    placeholder.className = 'gallery-placeholder';

    if (image.image) {
      const img = document.createElement('img');
      img.src = image.image;
      img.alt = image.label;
      img.loading = 'lazy';
      placeholder.appendChild(img);
    } else {
      placeholder.style.backgroundColor = image.color || '#ccc';
      const label = document.createElement('span');
      label.className = 'gallery-label';
      label.textContent = image.label;
      placeholder.appendChild(label);
    }

    if (index === maxVisible - 1 && remainingCount > 0) {
      const overlay = document.createElement('div');
      overlay.className = 'gallery-overlay';
      overlay.textContent = `+${remainingCount} more`;
      placeholder.appendChild(overlay);
    }

    item.appendChild(placeholder);
    grid.appendChild(item);
  });
}

// ============================================
// LIGHTBOX FUNCTIONALITY
// ============================================
function openLightbox(index) {
  currentLightboxIndex = index;
  updateLightboxContent();
  document.getElementById('lightboxOverlay').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightboxOverlay').classList.remove('active');
  document.body.style.overflow = 'auto';
}

function closeLightboxOnOverlay(event) {
  if (event.target === document.getElementById('lightboxOverlay')) {
    closeLightbox();
  }
}

function navigateLightbox(direction) {
  currentLightboxIndex = (currentLightboxIndex + direction + currentTabImages.length) % currentTabImages.length;
  updateLightboxContent();
}

function updateLightboxContent() {
  const image = currentTabImages[currentLightboxIndex];
  const lightboxImage = document.getElementById('lightboxImage');
  
  if (image.image) {
    lightboxImage.style.backgroundColor = 'transparent';
    const img = document.createElement('img');
    img.src = image.image;
    img.alt = image.label;
    lightboxImage.innerHTML = '';
    lightboxImage.appendChild(img);
  } else {
    lightboxImage.style.backgroundColor = image.color;
    lightboxImage.innerHTML = `<span class="lightbox-image-label">${image.label}</span>`;
  }
  
  document.getElementById('lightboxCounter').textContent = `${currentLightboxIndex + 1} / ${currentTabImages.length}`;
}

// Touch swipe for lightbox
let lightboxTouchStartX = 0;
let lightboxTouchEndX = 0;

document.getElementById('lightboxOverlay').addEventListener('touchstart', function(e) {
  lightboxTouchStartX = e.changedTouches[0].screenX;
}, false);

document.getElementById('lightboxOverlay').addEventListener('touchend', function(e) {
  lightboxTouchEndX = e.changedTouches[0].screenX;
  handleLightboxSwipe();
}, false);

function handleLightboxSwipe() {
  if (lightboxTouchEndX < lightboxTouchStartX - 50) {
    navigateLightbox(1);
  }
  if (lightboxTouchEndX > lightboxTouchStartX + 50) {
    navigateLightbox(-1);
  }
}

// ============================================
// REVIEWS CAROUSEL
// ============================================
function initReviews() {
  const carouselTrack = document.getElementById('carouselTrack');
  if (!carouselTrack || !window.DATA || !window.DATA.reviews) {
    console.error('Reviews carousel or data not found');
    return;
  }
  
  // Clear existing items
  carouselTrack.innerHTML = '';
  
  // Duplicate reviews for infinite scroll effect
  const reviewsToShow = [...window.DATA.reviews, ...window.DATA.reviews];
  
  reviewsToShow.forEach(function(review) {
    const card = document.createElement('div');
    card.className = 'review-card';
    card.innerHTML = `
      <div class="review-header">
        <div class="review-avatar">${review.initials}</div>
        <div class="review-info">
          <div class="review-name">${review.name}</div>
          <div class="review-stars">${generateStars(review.stars)}</div>
        </div>
      </div>
      <p class="review-description">${review.description}</p>
    `;
    carouselTrack.appendChild(card);
  });
}

// Helper function to generate star rating
function generateStars(stars) {
  let starHTML = '';
  for (let i = 0; i < 5; i++) {
    starHTML += i < stars ? '⭐' : '';
  }
  return starHTML;
}


// ============================================
// CAROUSEL DRAG FUNCTIONALITY
// ============================================
function initCarouselDrag() {
  const carousel = document.querySelector('.reviews-carousel');
  const track = document.querySelector('.carousel-track');
  if (!carousel || !track) return;
  
  let isDragging = false;
  let startX = 0;
  let currentTranslate = 0;
  let prevTranslate = 0;
  let animationID = null;
  let startTime = 0;

  function getCurrentTransform() {
    const style = window.getComputedStyle(track);
    const matrix = new DOMMatrix(style.transform);
    return matrix.m41;
  }

  carousel.addEventListener('mousedown', function(e) {
    isDragging = true;
    startX = e.clientX;
    startTime = Date.now();
    
    prevTranslate = getCurrentTransform();
    currentTranslate = prevTranslate;
    
    track.classList.add('paused');
    carousel.classList.add('dragging');
    
    if (animationID) {
      cancelAnimationFrame(animationID);
    }
  });

  carousel.addEventListener('mousemove', function(e) {
    if (!isDragging) return;
    
    e.preventDefault();
    const currentX = e.clientX;
    const diff = currentX - startX;
    currentTranslate = prevTranslate + diff;
    
    track.style.transform = `translateX(${currentTranslate}px)`;
  });

  function stopDragging() {
    if (!isDragging) return;
    
    isDragging = false;
    carousel.classList.remove('dragging');
    
    const movedBy = currentTranslate - prevTranslate;
    const timeElapsed = Date.now() - startTime;
    
    if (Math.abs(movedBy) > 5 && timeElapsed < 200) {
      const momentum = (movedBy / timeElapsed) * 100;
      currentTranslate += momentum;
    }
    
    const cardWidth = 344;
    const totalCards = 6;
    const trackWidth = cardWidth * totalCards;
    
    let normalizedTranslate = currentTranslate % trackWidth;
    if (normalizedTranslate > 0) normalizedTranslate -= trackWidth;
    
    track.style.transform = `translateX(${normalizedTranslate}px)`;
    track.style.animation = 'none';
    
    void track.offsetHeight;
    
    setTimeout(function() {
      track.classList.remove('paused');
      track.style.animation = '';
    }, 100);
  }

  carousel.addEventListener('mouseup', stopDragging);
  carousel.addEventListener('mouseleave', stopDragging);
  carousel.addEventListener('dragstart', function(e) {
    e.preventDefault();
  });
}

// ============================================
// NAVIGATION & KEYBOARD
// ============================================
function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (element) {
    const headerHeight = 80;
    const elementPosition = element.offsetTop - headerHeight;
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
  }
}

function initKeyboardNavigation() {
  document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
      if (document.getElementById('lightboxOverlay').classList.contains('active')) {
        closeLightbox();
      } else {
        closeContactModal();
      }
    }
    if (document.getElementById('lightboxOverlay').classList.contains('active')) {
      if (event.key === 'ArrowLeft') {
        navigateLightbox(-1);
      } else if (event.key === 'ArrowRight') {
        navigateLightbox(1);
      }
    }
  });
}

// Make functions globally available
if (typeof window !== 'undefined') {
  window.nextBanner = nextBanner;
  window.prevBanner = prevBanner;
  window.showBanner = showBanner;
  window.scrollToSection = scrollToSection;
  window.openContactModal = openContactModal;
  window.openContactModalDirect = openContactModalDirect;
  window.openModalWithOption = openModalWithOption;
  window.closeContactModal = closeContactModal;
  window.closeModalOnOverlay = closeModalOnOverlay;
  window.updatePriceOptions = updatePriceOptions;
  window.openMiniGalleryLightbox = openMiniGalleryLightbox;
  window.closeMiniGalleryLightbox = closeMiniGalleryLightbox;
  window.closeMiniGalleryLightboxOnOverlay = closeMiniGalleryLightboxOnOverlay;
  window.navigateMiniGalleryLightbox = navigateMiniGalleryLightbox;
  window.proceedToWhatsApp = proceedToWhatsApp;
  window.switchGalleryTab = switchGalleryTab;
  window.openLightbox = openLightbox;
  window.closeLightbox = closeLightbox;
  window.closeLightboxOnOverlay = closeLightboxOnOverlay;
  window.navigateLightbox = navigateLightbox;
  window.generateStars = generateStars;
}