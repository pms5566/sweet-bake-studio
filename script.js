/**
 * Sweet Bake Studio - Interactive Web Scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  // ==========================================
  // HEADER SCROLL STYLING
  // ==========================================
  const header = document.getElementById('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load

  // ==========================================
  // MOBILE HAMBURGER MENU
  // ==========================================
  const hamburger = document.getElementById('hamburger-toggle');
  const navMenu = document.getElementById('nav-menu');
  const navLinks = document.querySelectorAll('.nav-menu .nav-link, .nav-menu .btn');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // ==========================================
  // ACTIVE LINK HIGHLIGHT ON SCROLL
  // ==========================================
  const sections = document.querySelectorAll('section[id], header[id]');
  const menuLinks = document.querySelectorAll('.nav-link');

  const scrollSpy = () => {
    let currentSectionId = '';
    const scrollPosition = window.scrollY + 150; // offset for nav header height

    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    menuLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${currentSectionId}`) {
        link.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', scrollSpy);
  scrollSpy(); // Initial call
});

// ==========================================
// MENU FILTERING LOGIC
// ==========================================
function filterMenu(category) {
  // Toggle Active Tab Button Class
  const tabButtons = document.querySelectorAll('.menu-tab');
  tabButtons.forEach(btn => {
    btn.classList.remove('active');
  });

  // Find the clicked tab button and highlight it
  const eventTarget = window.event ? window.event.currentTarget : null;
  if (eventTarget) {
    eventTarget.classList.add('active');
  } else {
    // Fallback search if event not triggered natively
    tabButtons.forEach(btn => {
      if (btn.getAttribute('onclick') && btn.getAttribute('onclick').includes(category)) {
        btn.classList.add('active');
      }
    });
  }

  // Filter Item Grid
  const items = document.querySelectorAll('.menu-item');
  items.forEach(item => {
    item.classList.remove('show');
    item.classList.add('hide');

    if (category === 'all' || item.classList.contains(category)) {
      // Add a slight timeout to let display update, then animate fadeIn
      setTimeout(() => {
        item.classList.remove('hide');
        item.classList.add('show');
      }, 50);
    }
  });
}

// ==========================================
// AUTO PRE-FILL FORM FROM MENU CLICK
// ==========================================
function quickOrder(itemName, itemCategory) {
  const formSection = document.getElementById('order-form');
  const cakeTypeInput = document.getElementById('order-cake-type');
  
  if (cakeTypeInput && formSection) {
    // Auto-fill values
    cakeTypeInput.value = `${itemName} (${itemCategory})`;
    
    // Focus element and scroll smoothly
    formSection.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      cakeTypeInput.focus();
    }, 800);
  }
}

// ==========================================
// FORM SUBMIT & WHATSAPP REDIRECT
// ==========================================
let pendingRedirectUrl = "";
const successModal = document.getElementById('order-success-modal');

function handleFormSubmit(event) {
  event.preventDefault();

  const name = document.getElementById('order-name').value.trim();
  const phone = document.getElementById('order-phone').value.trim();
  const cakeType = document.getElementById('order-cake-type').value.trim();
  const occasion = document.getElementById('order-occasion').value;
  const date = document.getElementById('order-date').value;
  const message = document.getElementById('order-message').value.trim() || "No message";
  const customizations = document.getElementById('order-details').value.trim() || "None";

  // Formulate WhatsApp Text with nice emojis
  const waText = `Hello Sweet Bake Studio! 🎂🍰%0A` +
    `I would like to place an order details from the website:%0A%0A` +
    `*Name:* ${encodeURIComponent(name)}%0A` +
    `*Phone (WhatsApp):* ${encodeURIComponent(phone)}%0A` +
    `*Item/Cake:* ${encodeURIComponent(cakeType)}%0A` +
    `*Occasion:* ${encodeURIComponent(occasion)}%0A` +
    `*Preferred Date:* ${encodeURIComponent(date)}%0A` +
    `*Message on Cake:* ${encodeURIComponent(message)}%0A` +
    `*Custom Details:* ${encodeURIComponent(customizations)}%0A%0A` +
    `Please confirm availability and booking payment links. Thank you!`;

  const studioWhatsAppNumber = "919876543210"; // Rajpura studio business WhatsApp
  const waUrl = `https://wa.me/${studioWhatsAppNumber}?text=${waText}`;

  // Open custom success modal with confirmation redirect link
  openSuccessModal(waUrl);
}

function openSuccessModal(url) {
  pendingRedirectUrl = url;
  if (successModal) {
    successModal.classList.add('active');
  } else {
    // Direct redirect fallback if modal DOM missing
    window.open(url, '_blank');
  }
}

function closeSuccessModal() {
  if (successModal) {
    successModal.classList.remove('active');
  }
  if (pendingRedirectUrl) {
    window.open(pendingRedirectUrl, '_blank');
    pendingRedirectUrl = "";
  }
}
