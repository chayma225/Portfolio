(function($) {
    "use strict";

    $(window).on('load', function() {
        $(".preloader").fadeOut("slow", function() {
            $(".preloader-left").addClass("slide-left");
        });

        $('#lionhero').owlCarousel({
            animateOut: 'fadeOut',
            nav: true,
            navText: [
                '<i class="ion-ios-arrow-thin-left"></i>',
                '<i class="ion-ios-arrow-thin-right"></i>'
            ],
            items: 1,
            navSpeed: 400,
            loop: true,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
        });

        $('#liontextslider').owlCarousel({
            nav: false,
            items: 1,
            navSpeed: 400,
            loop: true,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
        });

        $('#liontestimonial').owlCarousel({
            nav: true,
            navText: [
                '<i class="ion-ios-arrow-thin-left"></i>',
                '<i class="ion-ios-arrow-thin-right"></i>'
            ],
            items: 1,
            navSpeed: 400,
            loop: true,
            autoplay: true,
            autoplayTimeout: 4000,
            autoplayHoverPause: true,
        });
    });

    $('.portfolio-block, .menu-item').on('click', function() {

        //Portfolio masonry
        var $container = $('#portfolio-container');
        $container.isotope({
            masonry: {
                columnWidth: '.portfolio-item'
            },
            itemSelector: '.portfolio-item'
        });
        $('#filters').on('click', 'li', function() {
            $('#filters li').removeClass('active');
            $(this).addClass('active');
            var filterValue = $(this).attr('data-filter');
            $container.isotope({ filter: filterValue });
        });

    });

    // Typing Animation (Typed.js)
    $('#element').typed({
        strings: ["Information Systems Development Student"],
        typeSpeed: -50,
        loop: true,
        startDelay: 500,
        backDelay: 3000,
        contentType: 'html',
    });

    //Video background
    var myPlayer;
    $(function() {
        myPlayer = $("#bgndVideo").YTPlayer({ useOnMobile: true, mobileFallbackImage: "assets/mask-4.png" });

    });

    //Portfolio Modal
    $(document).on('click', '.open-project1', function() {
        var projectUrl = $(this).attr("href");
        $('.inline-menu-container').removeClass('showx');
        $('.sidebar-menu').addClass('hidex');
        $('.content-blocks.pop').addClass('showx');
        $('.content-blocks.pop section').load(projectUrl + ' .load-data > *');
        return false;
    });

    //Blog post Modal
    $('.open-post').on('click', function() {
        var postUrl = $(this).attr("href");
        $('.inline-menu-container').removeClass('showx');
        $('.sidebar-menu').addClass('hidex');
        $('.content-blocks.pop').addClass('showx');
        $('.content-blocks.pop section').load(postUrl);
        return false;
    });

    //On Click Open Menu Items
    $('.menu-block, .menu-item').on('click', function() {
        $('.name-block').addClass('reverse');
        $('.name-block-container').addClass('reverse');
        $('.menu-blocks').addClass('hidex');
        $('.inline-menu-container').addClass('showx');
        $('.inline-menu-container.style2').addClass('dark');
    });
    //On Click Open About/Resume Block
    $('.about-block, .menu-item.about').on('click', function() {
        $('.content-blocks').removeClass('showx');
        $('.content-blocks.about').addClass('showx');
        $('.menu-item').removeClass('active');
        $('.menu-item.about').addClass('active');
    });
    //On Click Open Portfolio Block
    $('.portfolio-block, .menu-item.portfolio').on('click', function() {
        $('.content-blocks').removeClass('showx');
        $('.content-blocks.portfolio').addClass('showx');
        $('.menu-item').removeClass('active');
        $('.menu-item.portfolio').addClass('active');
    });
    //On Click Open Blog Block
    $('.blog-block, .menu-item.blog').on('click', function() {
        $('.content-blocks').removeClass('showx');
        $('.content-blocks.blog').addClass('showx');
        $('.menu-item').removeClass('active');
        $('.menu-item.blog').addClass('active');
    });
    //On Click Open Contact Block
    $('.contact-block, .menu-item.contact').on('click', function() {
        $('.content-blocks').removeClass('showx');
        $('.content-blocks.contact').addClass('showx');
        $('.menu-item').removeClass('active');
        $('.menu-item.contact').addClass('active');
    });

    //On Click Close Blocks
    $('#close').on('click', function() {
        $('.name-block').removeClass('reverse');
        $('.name-block-container').removeClass('reverse');
        $('.content-blocks').removeClass('showx');
        $('.menu-blocks').removeClass('hidex');
        $('.inline-menu-container').removeClass('showx');
        $('.menu-item').removeClass('active');
    });
    //On Click Close Blog Post And Project Details
    $('#close-pop').on('click', function() {
        $('.content-blocks.pop').removeClass('showx');
        $('.sidebar-menu').removeClass('hidex');
        $('.inline-menu-container').addClass('showx');
        $('.content-blocks.pop section').empty();
    });

    $('.menu-block, .menu-item, #close').on('click', function() {
        $('.content-blocks').animate({ scrollTop: 0 }, 800);
    });

    //Function for 'Index-Menu2.html'
    $('#home').on('click', function() {
        $('.content-blocks').removeClass('showx');
        $('.menu-item').removeClass('active');
        $(this).addClass('active');
        $('.inline-menu-container.style2').removeClass('dark');
    });

    //Custom Cursor
    if (('.cursor').length > 0) {
        var $circleCursor = $('.cursor');

        function moveCursor(e) {
            var t = e.clientX + "px",
                n = e.clientY + "px";
            TweenMax.to($circleCursor, .2, {
                left: t,
                top: n,
                ease: 'Power1.easeOut'
            });
        }
        $(window).on('mousemove', moveCursor);

        function zoomCursor() {
            TweenMax.to($circleCursor, .2, {
                borderWidth: '1px',
                opacity: 0.1,
                scale: 2,
                ease: 'Power1.easeOut'
            });
        }

        $(document).on('mouseenter', 'a, .zoom-cursor, .menu-item', zoomCursor);

        function noCursor() {
            TweenMax.to($circleCursor, .2, {
                opacity: 0,
                ease: 'Power1.easeOut'
            });
        }
        $(document).on('mouseenter', 'button, .btn', noCursor);

        function defaultCursor() {
            TweenLite.to($circleCursor, .1, {
                borderWidth: '2px',
                opacity: 0.5,
                scale: 1,
                ease: 'Power1.easeOut'
            });
        }

        $(document).on('mouseleave', 'a, .zoom-cursor, .menu-item, button, .btn', defaultCursor);

        $(document).ready(function() {

            $('.cursor').css('transform', 'scale(1)');
        });
    }

    //Leaflet Map

    var mymap = L.map('map').setView([40.6700, -73.9400], 14);

    L.tileLayer('https://api.mapbox.com/styles/v1/{id}/tiles/{z}/{x}/{y}?access_token=pk.eyJ1IjoibWFwYm94IiwiYSI6ImNpejY4NXVycTA2emYycXBndHRqcmZ3N3gifQ.rJcFIG214AriISLbB6B5aw', {
        maxZoom: 18,
        attribution: '',
        id: 'mapbox/streets-v11',
        tileSize: 512,
        zoomOffset: -1
    }).addTo(mymap);

    var icon = L.divIcon({
        className: 'custom-div-icon',
        html: "<div class='map-marker'></div>",
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });

    L.marker([40.6700, -73.9400], { icon: icon }).addTo(mymap);

})(jQuery);
/**
 * Custom Portfolio - Interactive Features
 * Handles animations, hover effects, and smooth interactions
 */

document.addEventListener('DOMContentLoaded', function() {
  initializePortfolioCards();
  setupProjectCardInteractions();
  setupFilterInteractions();
});

/**
 * Initialize portfolio cards with animations
 */
function initializePortfolioCards() {
  const cards = document.querySelectorAll('.portfolio-item');
  
  cards.forEach((card, index) => {
    // Add animation delay
    card.style.animation = `slideUpFade 0.6s ease-out forwards`;
    card.style.animationDelay = `${index * 150}ms`;
  });

  // Add keyframes if not already present
  if (!document.querySelector('style[data-portfolio-animations]')) {
    const style = document.createElement('style');
    style.setAttribute('data-portfolio-animations', 'true');
    style.textContent = `
      @keyframes slideUpFade {
        from {
          opacity: 0;
          transform: translateY(20px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }
    `;
    document.head.appendChild(style);
  }
}

/**
 * Setup hover and click interactions for project cards
 */
function setupProjectCardInteractions() {
  const columns = document.querySelectorAll('.portfolio-column');
  const logoLinks = document.querySelectorAll('.project-logo-wrapper');

  // Card hover effects
  columns.forEach(column => {
    column.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px)';
    });

    column.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0)';
    });
  });

  // Logo link interactions
  logoLinks.forEach(logo => {
    logo.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.1) rotate(8deg)';
    });

    logo.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1) rotate(0deg)';
    });

    logo.addEventListener('click', function(e) {
      createRipple(e, this);
    });
  });

  // Tech tag hover effects
  const techTags = document.querySelectorAll('.tech-tag');
  techTags.forEach(tag => {
    tag.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
    });

    tag.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });
}

/**
 * Create ripple effect on logo click
 */
function createRipple(event, element) {
  const ripple = document.createElement('span');
  
  const rect = element.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height);
  const x = event.clientX - rect.left - size / 2;
  const y = event.clientY - rect.top - size / 2;

  ripple.style.width = ripple.style.height = size + 'px';
  ripple.style.left = x + 'px';
  ripple.style.top = y + 'px';
  ripple.classList.add('ripple-effect');

  // Add ripple styles if not already in CSS
  if (!document.querySelector('style[data-ripple-effect]')) {
    const style = document.createElement('style');
    style.setAttribute('data-ripple-effect', 'true');
    style.textContent = `
      .project-logo-wrapper {
        position: relative;
        overflow: hidden;
      }
      
      .ripple-effect {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
      }
      
      @keyframes ripple-animation {
        to {
          transform: scale(4);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(style);
  }

  element.appendChild(ripple);
  
  setTimeout(() => ripple.remove(), 600);
}

/**
 * Setup filter interactions (if using isotope)
 */
function setupFilterInteractions() {
  const filterItems = document.querySelectorAll('#filters li');
  
  filterItems.forEach(item => {
    item.addEventListener('click', function() {
      // Remove active class from all items
      filterItems.forEach(li => li.classList.remove('active'));
      // Add active class to clicked item
      this.classList.add('active');
      
      // Get filter value
      const filterValue = this.getAttribute('data-filter');
      
      // Filter portfolio items
      filterPortfolioItems(filterValue);
    });
  });
}

/**
 * Filter portfolio items based on filter value
 */
function filterPortfolioItems(filterValue) {
  const items = document.querySelectorAll('.portfolio-item');
  
  items.forEach(item => {
    if (filterValue === '*') {
      // Show all items
      item.style.display = 'block';
      item.style.animation = 'slideUpFade 0.3s ease-out forwards';
    } else {
      // Check if item has the filter class
      if (item.classList.contains(filterValue.substring(1))) {
        item.style.display = 'block';
        item.style.animation = 'slideUpFade 0.3s ease-out forwards';
      } else {
        item.style.display = 'none';
      }
    }
  });
}

/**
 * Smooth scroll to portfolio section
 */
function scrollToPortfolio() {
  const portfolioSection = document.querySelector('.content-blocks.portfolio');
  if (portfolioSection) {
    portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Handle responsive behavior
 */
function handleResponsive() {
  const isMobile = window.innerWidth < 768;
  const columns = document.querySelectorAll('.portfolio-column');

  columns.forEach(column => {
    if (isMobile) {
      column.style.textAlign = 'center';
      column.style.flexDirection = 'column';
      column.style.alignItems = 'center';
    }
  });
}

// Handle window resize
window.addEventListener('resize', handleResponsive);

// Initial responsive check
handleResponsive();

// Export functions for external use if needed
window.PortfolioModule = {
  scrollToPortfolio,
  initializePortfolioCards,
  setupProjectCardInteractions,
  filterPortfolioItems
};
