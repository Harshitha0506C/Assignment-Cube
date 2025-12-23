// 1. Image Gallery Logic
function updateGallery(thumbnail, newSrc) {
    // Update Main Image
    const mainImage = document.getElementById('currentImage');
    
    // Add fade effect
    mainImage.style.opacity = '0.5';
    
    setTimeout(() => {
        mainImage.src = newSrc;
        mainImage.style.opacity = '1';
    }, 200);

    // Update Active Thumbnail styling
    document.querySelectorAll('.thumb').forEach(thumb => {
        thumb.classList.remove('active');
    });
    thumbnail.classList.add('active');
}

// 2. Subscription Plan Selector Logic
function selectPlan(planType) {
    // Get all option rows
    const options = document.querySelectorAll('.sub-option');
    
    // Reset active class
    options.forEach(opt => opt.classList.remove('active'));
    
    // Add active class to the clicked one (event bubbling handles the click on label)
    // Note: In HTML we used inline onclick for simplicity, 
    // but identifying the specific element is safer:
    
    if (planType === 'single') {
        options[0].classList.add('active');
        options[0].querySelector('input').checked = true;
    } else {
        options[1].classList.add('active');
        options[1].querySelector('input').checked = true;
    }
}

// 3. Fragrance Selector Logic
function selectFragrance(element) {
    document.querySelectorAll('.fragrance-item').forEach(el => {
        el.classList.remove('selected');
    });
    element.classList.add('selected');
}

// 4. Accordion Logic
function toggleAccordion(header) {
    const item = header.parentElement;
    const isOpen = item.classList.contains('open');
    
    // Close all items first (Accordion behavior)
    document.querySelectorAll('.accordion-item').forEach(el => {
        el.classList.remove('open');
        el.querySelector('.acc-icon').textContent = '+';
    });

    // If it wasn't open, open it now
    if (!isOpen) {
        item.classList.add('open');
        header.querySelector('.acc-icon').textContent = '−';
    }
}

// 5. Mobile Menu Toggle (Optional basic implementation)
const mobileBtn = document.querySelector('.mobile-toggle');
if(mobileBtn) {
    mobileBtn.addEventListener('click', () => {
        alert("Mobile menu would slide out here. (Implementation requires extra CSS/HTML structure)");
    });
}