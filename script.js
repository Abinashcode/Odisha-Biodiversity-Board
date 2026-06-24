/* ============================
   REAL-TIME DATE AND TIME DISPLAY
============================ */
function updateDateTime() {
  const now = new Date();
  
  // Get weekday
  const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const weekday = weekdays[now.getDay()];
  
  // Get date
  const date = now.getDate().toString().padStart(2, '0');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const month = months[now.getMonth()];
  const year = now.getFullYear();
  
  // Get time
  let hours = now.getHours();
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const seconds = now.getSeconds().toString().padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = (hours % 12).toString().padStart(2, '0');
  if (hours === '00') hours = '12';
  
  // Format: "Weekday, DD Mon, YYYY HH:MM:SS AM/PM"
  const dateTimeString = `${weekday}, ${date} ${month}, ${year} ${hours}:${minutes}:${seconds} ${ampm}`;
  
  // Update the display element
  const displayElement = document.querySelector('.top-accessibility-bar div:first-child');
  if (displayElement) {
    displayElement.textContent = dateTimeString;
  }
}

// Update time immediately on page load
updateDateTime();

// Update time every second
setInterval(updateDateTime, 1000);

/* ============================
   MOBILE MENU TOGGLE
============================ */
function toggleMobileMenu() {
  const nav = document.querySelector('.nav-links');
  const burger = document.querySelector('.hamburger');

  if (!nav || !burger) return;

  nav.classList.toggle('active');
  burger.classList.toggle('active');
  burger.setAttribute('aria-expanded', nav.classList.contains('active'));

  document.body.style.overflow = nav.classList.contains('active') ? 'hidden' : '';
}

/* ============================
   DROPDOWN MENU FUNCTIONALITY
============================ */
document.addEventListener('DOMContentLoaded', function() {
  // Mobile dropdown toggle
  const menuItems = document.querySelectorAll('.menu-item.has-dropdown');
  
  menuItems.forEach(item => {
    const link = item.querySelector('a');
    
    const toggleDropdown = function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        e.stopPropagation();
        // Close all other dropdowns
        menuItems.forEach(otherItem => {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });
        item.classList.toggle('active');
      }
    };
    
    link.addEventListener('click', toggleDropdown);
    link.addEventListener('touchstart', toggleDropdown);
  });

  // Close dropdowns when clicking outside (desktop)
  document.addEventListener('click', function(e) {
    if (window.innerWidth > 768) {
      menuItems.forEach(item => {
        if (!item.contains(e.target)) {
          // Dropdowns close automatically on hover out, but this ensures clean state
        }
      });
    }
  });

  // Handle window resize
  window.addEventListener('resize', function() {
    if (window.innerWidth > 768) {
      // Remove active class from all menu items on desktop
      menuItems.forEach(item => {
        item.classList.remove('active');
      });
      const nav = document.querySelector('.nav-links');
      const burger = document.querySelector('.hamburger');
      if (nav && burger) {
        nav.classList.remove('active');
        burger.classList.remove('active');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    }
  });
});


/* ============================
   1) HERO AUTO SLIDER (Left–Right)
============================ */
const heroSlides = document.querySelector('.slides');
const totalHeroSlides = document.querySelectorAll('.slide').length;
let heroIndex = 0;

function showHeroSlide(index) {
    if (!heroSlides) return;
    if (index >= totalHeroSlides) {
        heroSlides.style.transition = "none";
        heroSlides.style.transform = "translateX(0%)";

        void heroSlides.offsetWidth; // Force reflow

        heroSlides.style.transition = "transform 0.8s ease-in-out";
        heroIndex = 1;
        heroSlides.style.transform = `translateX(-100%)`;
    } else {
        heroIndex = index;
        heroSlides.style.transform = `translateX(-${heroIndex * 100}%)`;
    }
}

if (heroSlides) {
    setInterval(() => {
        showHeroSlide(heroIndex + 1);
    }, 3000);
}

// Navigation buttons
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');

if (prevButton) {
    prevButton.addEventListener('click', () => {
        heroIndex--;
        showHeroSlide(heroIndex);
    });
}

if (nextButton) {
    nextButton.addEventListener('click', () => {
        heroIndex++;
        showHeroSlide(heroIndex);
    });
}


/* ============================
   2) BUILDING IMAGE SLIDER (Static Image Change)
============================ */
// (Currently disabled by you)


/* ============================
   3) ABOUT SECTION VIDEO
============================ */
document.addEventListener('DOMContentLoaded', function() {
  const aboutVideo = document.getElementById('aboutVideo');
  
  if (aboutVideo) {
    // Ensure video plays continuously (loop)
    aboutVideo.addEventListener('ended', function() {
      this.currentTime = 0;
      this.play();
    });
    
    // Try to play video on load with autoplay
    aboutVideo.play().catch(function(error) {
      console.log('Video autoplay prevented:', error);
      // Some browsers require user interaction before autoplay
    });
    
    // Handle play button and overlay click
    const playButton = document.querySelector('.play-button');
    const videoOverlay = document.querySelector('.video-overlay');
    
    if (videoOverlay) {
      videoOverlay.addEventListener('click', function(e) {
        e.stopPropagation();
        if (aboutVideo.paused) {
          aboutVideo.play();
          videoOverlay.style.opacity = '0';
        } else {
          aboutVideo.pause();
          videoOverlay.style.opacity = '1';
        }
      });
    }
    
    if (playButton) {
      playButton.addEventListener('click', function(e) {
        e.stopPropagation();
        if (aboutVideo.paused) {
          aboutVideo.play();
          if (videoOverlay) {
            videoOverlay.style.opacity = '0';
          }
        } else {
          aboutVideo.pause();
          if (videoOverlay) {
            videoOverlay.style.opacity = '1';
          }
        }
      });
    }
    
    // Show/hide overlay based on video state
    aboutVideo.addEventListener('play', function() {
      if (videoOverlay) {
        videoOverlay.style.opacity = '0';
      }
    });
    
    aboutVideo.addEventListener('pause', function() {
      if (videoOverlay && !this.ended) {
        videoOverlay.style.opacity = '1';
      }
    });
  }
});

/* ================= PERFECT CARD CIRCULAR SLIDER SCRIPT ================= */
;(function(){
  try {
    const items = document.querySelectorAll('.slider .item');
    if (!items || items.length === 0) return;

    const total = items.length;
    let active = 0;

    function loadShow() {
        for (let i = 0; i < total; i++) {
            const offset = (i - active + total) % total;
            const zIndex = total - offset;
            const scale = offset === 0 ? 1 : 0.8;
            const opacity = offset === 0 ? 1 : 0.6;
            const translateX = offset * 220;

            if (offset > total / 2) {
                const leftOffset = total - offset;
                items[i].style.transform = `translateX(${-220 * leftOffset}px) scale(0.8)`;
                items[i].style.zIndex = -leftOffset;
                items[i].style.opacity = 0.6;
            } else {
                items[i].style.transform = `translateX(${translateX}px) scale(${scale})`;
                items[i].style.zIndex = zIndex;
                items[i].style.opacity = opacity;
            }
        }
    }

    loadShow();

    setInterval(() => {
        active = (active + 1) % total;
        loadShow();
    }, 2000);
  } catch (e) {
    console.error('Slider init error:', e);
  }
})();


// About section now uses video - no JavaScript needed


/* ============================
  CHAIRPERSON IMAGE HANDLER
============================ */
document.addEventListener('DOMContentLoaded', function() {
  const chairpersonImg = document.getElementById('chairperson-img');
  const photoPlaceholder = document.querySelector('.photo-placeholder');
  
  if (chairpersonImg && photoPlaceholder) {
    // Check if image source is provided
    if (chairpersonImg.src && chairpersonImg.src.trim() !== '') {
      // Image source exists, try to load it
      chairpersonImg.onload = function() {
        if (this.naturalWidth > 0) {
          photoPlaceholder.classList.add('has-image');
          this.classList.add('loaded');
        }
      };
      
      chairpersonImg.onerror = function() {
        // Image doesn't exist or failed to load, keep placeholder visible
        photoPlaceholder.classList.remove('has-image');
        this.classList.remove('loaded');
      };
      
      // Set a test source to trigger load/error events
      const testSrc = chairpersonImg.getAttribute('data-src') || chairpersonImg.src;
      if (testSrc) {
        chairpersonImg.src = testSrc;
      }
    }
  }

  /* ============================
    STAFF PHOTOS HANDLER
  ============================ */
  function loadStaffPhotos() {
    const staffPhotos = document.querySelectorAll('.staff-photo');
    
    staffPhotos.forEach(function(img) {
      const container = img.closest('.staff-photo-container');
      const placeholder = container ? container.querySelector('.staff-photo-placeholder') : null;
      const dataSrc = img.getAttribute('data-src');
      
      if (dataSrc && dataSrc.trim() !== '') {
        // Create a new image to test if it exists
        const testImg = new Image();
        
        testImg.onload = function() {
          // Image exists, load it
          img.src = dataSrc;
          img.onload = function() {
            if (this.naturalWidth > 0) {
              container.classList.add('has-image');
              this.classList.add('loaded');
              if (placeholder) {
                placeholder.style.display = 'none';
              }
            }
          };
        };
        
        testImg.onerror = function() {
          // Image doesn't exist, keep placeholder visible
          if (placeholder) {
            placeholder.style.display = 'flex';
          }
          img.style.display = 'none';
        };
        
        // Test the image
        testImg.src = dataSrc;
      } else {
        // No data-src provided, keep placeholder visible
        if (placeholder) {
          placeholder.style.display = 'flex';
        }
        img.style.display = 'none';
      }
    });
  }
  
  // Load staff photos when page loads
  loadStaffPhotos();

  /* ============================
    ORGANOGRAM IMAGE HANDLER
  ============================ */
  const organogramImg = document.getElementById('organogram-img');
  const organogramContainer = document.querySelector('.organogram-image-container');
  
  if (organogramImg && organogramContainer) {
    // Check if image source is provided
    if (organogramImg.src && organogramImg.src.trim() !== '') {
      organogramImg.onload = function() {
        if (this.naturalWidth > 0) {
          organogramContainer.classList.add('has-image');
        }
      };
      
      organogramImg.onerror = function() {
        // Image doesn't exist or failed to load, keep placeholder visible
        organogramContainer.classList.remove('has-image');
      };
      
      // Set a test source to trigger load/error events
      const testSrc = organogramImg.getAttribute('data-src') || organogramImg.src;
      if (testSrc) {
        organogramImg.src = testSrc;
      }
    }
  }
});

/* ============================
  4) PUBLICATIONS OWL CAROUSEL
============================ */

/* ============================
   Publications Owl Carousel
=============================== */
$(document).ready(function () {
    // Initialize Publications Carousel (Old small carousel)
    if ($(".publications-carousel").length > 0) {
        $(".publications-carousel").owlCarousel({
            items: 3,
            loop: true,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 3000,
            autoplayHoverPause: true,
            margin: 15,
            smartSpeed: 800,
            responsive: {
                0: {
                    items: 1,
                    nav: true,
                    margin: 10
                },
                600: {
                    items: 2,
                    nav: true,
                    margin: 12
                },
                1000: {
                    items: 3,
                    nav: true,
                    margin: 15
                }
            },
            navText: [
                "<i class='fas fa-chevron-left'></i>",
                "<i class='fas fa-chevron-right'></i>"
            ],
            navContainer: false
        });
    }

    // Initialize Main Publications Carousel (New large slider)
    if ($(".publications-main-carousel").length > 0) {
        $(".publications-main-carousel").owlCarousel({
            items: 1,
            loop: true,
            nav: true,
            dots: false,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
            smartSpeed: 800,
            navText: [
                "<i class='fas fa-chevron-left'></i>",
                "<i class='fas fa-chevron-right'></i>"
            ],
            navContainer: false
        });
    }
});

/* ============================
   5) CONTACT FORM & CAPTCHA
=============================== */

// Generate random captcha
function generateCaptcha() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let captcha = '';
    for (let i = 0; i < 6; i++) {
        captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return captcha;
}

// Initialize captcha on page load
let currentCaptcha = generateCaptcha();

function initializeCaptcha() {
    const captchaDisplay = document.getElementById('captcha-display');
    if (captchaDisplay) {
        captchaDisplay.textContent = currentCaptcha;
    }
    
    // Refresh captcha button
    const refreshBtn = document.getElementById('refresh-captcha');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', function() {
            // Add rotation animation
            const icon = this.querySelector('i');
            if (icon) {
                icon.style.transition = 'transform 0.5s';
                icon.style.transform = 'rotate(360deg)';
                setTimeout(() => {
                    icon.style.transform = 'rotate(0deg)';
                }, 500);
            }
            
            currentCaptcha = generateCaptcha();
            const captchaDisplay = document.getElementById('captcha-display');
            if (captchaDisplay) {
                captchaDisplay.textContent = currentCaptcha;
            }
            // Clear the input field
            const captchaInput = document.getElementById('captcha-input');
            if (captchaInput) {
                captchaInput.value = '';
                captchaInput.focus();
            }
        });
    }
}

// Initialize when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeCaptcha);
} else {
    initializeCaptcha();
}

document.addEventListener('DOMContentLoaded', function() {
    // Ensure captcha is initialized
    initializeCaptcha();
    
    // Contact form submission
    const contactForm = document.getElementById('footer-contact-form') || document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const nameInput = document.getElementById('contact-name') || this.querySelector('input[name="name"]');
            const phoneInput = document.getElementById('contact-phone') || this.querySelector('input[name="phone"]');
            const emailInput = document.getElementById('contact-email') || this.querySelector('input[name="email"]');
            const messageInput = document.getElementById('contact-message') || this.querySelector('textarea[name="message"]');
            const captchaInput = document.getElementById('captcha-input');
            
            const name = nameInput ? nameInput.value.trim() : '';
            const phone = phoneInput ? phoneInput.value.trim() : '';
            const email = emailInput ? emailInput.value.trim() : '';
            const message = messageInput ? messageInput.value.trim() : '';
            const enteredCaptcha = captchaInput ? captchaInput.value.trim() : '';
            
            // Validation
            if (!name || !phone || !email || !message) {
                alert('Please fill in all required fields.');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }
            
            // Phone validation (basic)
            const phoneRegex = /^[\d\s\-\+\(\)]+$/;
            if (!phoneRegex.test(phone)) {
                alert('Please enter a valid phone number.');
                return;
            }
            
            // Captcha validation
            if (!enteredCaptcha) {
                alert('Please enter the captcha code.');
                return;
            }
            
            if (enteredCaptcha.toLowerCase() !== currentCaptcha.toLowerCase()) {
                alert('Captcha code is incorrect. Please try again.');
                // Generate new captcha
                currentCaptcha = generateCaptcha();
                if (captchaDisplay) {
                    captchaDisplay.textContent = currentCaptcha;
                }
                if (captchaInput) {
                    captchaInput.value = '';
                }
                return;
            }
            
            // Prepare form data
            const formData = {
                name: name,
                phone: phone,
                email: email,
                message: message,
                captcha: enteredCaptcha
            };
            
            // Here you can send the data to your server
            // For now, we'll just show a success message
            console.log('Form Data:', formData);
            
            // Disable submit button and show loading state
            const submitBtn = this.querySelector('.send-btn');
            const originalText = submitBtn ? submitBtn.textContent : 'Send Message';
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
                submitBtn.style.opacity = '0.7';
            }
            
            // Simulate form submission (replace with actual API call)
            setTimeout(() => {
                // Show success message
                alert('Thank you for your message! We will get back to you soon.');
                
                // Reset form
                this.reset();
                currentCaptcha = generateCaptcha();
                if (captchaDisplay) {
                    captchaDisplay.textContent = currentCaptcha;
                }
                
                // Re-enable submit button
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                    submitBtn.style.opacity = '1';
                }
            }, 1000);
            
            // Optional: Send to server via AJAX
            /*
            fetch('your-server-endpoint.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData)
            })
            .then(response => response.json())
            .then(data => {
                alert('Thank you for your message! We will get back to you soon.');
                contactForm.reset();
                currentCaptcha = generateCaptcha();
                captchaDisplay.textContent = currentCaptcha;
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Sorry, there was an error sending your message. Please try again later.');
            });
            */
        });
    }
});

/* ============================
   PHOTO GALLERY LIGHTBOX
============================ */
(function() {
    'use strict';
    
    let currentImageIndex = 0;
    let images = [];
    let lightboxModal, lightboxImage, lightboxCaption, lightboxClose, lightboxPrev, lightboxNext;
    
    function initLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');
        lightboxModal = document.getElementById('lightboxModal');
        
        if (!lightboxModal || galleryItems.length === 0) {
            console.log('Lightbox elements not found');
            return false;
        }
        
        lightboxImage = document.getElementById('lightboxImage');
        lightboxCaption = document.querySelector('.lightbox-caption');
        lightboxClose = document.querySelector('.lightbox-close');
        lightboxPrev = document.querySelector('.lightbox-prev');
        lightboxNext = document.querySelector('.lightbox-next');
        
        // Build images array
        images = [];
        galleryItems.forEach((item) => {
            const dataImage = item.getAttribute('data-image');
            const img = item.querySelector('.gallery-img');
            if (dataImage || (img && img.src)) {
                images.push({
                    src: dataImage || img.src,
                    alt: img ? img.getAttribute('alt') || 'Gallery Image' : 'Gallery Image'
                });
            }
        });
        
        if (images.length === 0) {
            console.log('No images found in gallery');
            return false;
        }
        
        // Attach click events to gallery items
        galleryItems.forEach((item, index) => {
            item.style.cursor = 'pointer';
            item.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                currentImageIndex = index;
                openLightbox();
            });
        });
        
        // Close button
        if (lightboxClose) {
            lightboxClose.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                closeLightbox();
            });
        }
        
        // Next button
        if (lightboxNext) {
            lightboxNext.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                showNextImage();
            });
        }
        
        // Previous button
        if (lightboxPrev) {
            lightboxPrev.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                showPrevImage();
            });
        }
        
        // Close on background click
        lightboxModal.addEventListener('click', function(e) {
            if (e.target === lightboxModal || e.target.classList.contains('lightbox-modal')) {
                closeLightbox();
            }
        });
        
        // Keyboard navigation
        document.addEventListener('keydown', function(e) {
            if (lightboxModal && lightboxModal.classList.contains('active')) {
                if (e.key === 'Escape' || e.keyCode === 27) {
                    closeLightbox();
                } else if (e.key === 'ArrowRight' || e.keyCode === 39) {
                    showNextImage();
                } else if (e.key === 'ArrowLeft' || e.keyCode === 37) {
                    showPrevImage();
                }
            }
        });
        
        return true;
    }
    
    function openLightbox() {
        if (!lightboxModal) return;
        
        lightboxModal.classList.add('active');
        lightboxModal.style.display = 'flex';
        updateLightboxImage();
        document.body.style.overflow = 'hidden';
    }
    
    function closeLightbox() {
        if (!lightboxModal) return;
        
        lightboxModal.classList.remove('active');
        lightboxModal.style.display = 'none';
        document.body.style.overflow = '';
    }
    
    function updateLightboxImage() {
        if (!lightboxImage || !images[currentImageIndex]) return;
        
        lightboxImage.src = images[currentImageIndex].src;
        if (lightboxCaption) {
            lightboxCaption.textContent = images[currentImageIndex].alt || '';
        }
    }
    
    function showNextImage() {
        if (images.length === 0) return;
        currentImageIndex = (currentImageIndex + 1) % images.length;
        updateLightboxImage();
    }
    
    function showPrevImage() {
        if (images.length === 0) return;
        currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;
        updateLightboxImage();
    }
    
    // Initialize when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initLightbox);
    } else {
        initLightbox();
    }
})();


// document.addEventListener('DOMContentLoaded', () => {

//   document.querySelectorAll('h1, h2, h3, h4, h5, h6')
//     .forEach(heading => heading.style.width = '100%');

// });


