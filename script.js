// JavaScript stuff
var isDarkMode = true;
var mobileMenuOpen = false;

// Theme toggle
function toggleTheme() {
  var body = document.body;
  
  if (body.classList.contains('dark')) {
    body.classList.remove('dark');
    isDarkMode = false;
    // Save to localStorage
    localStorage.setItem('theme', 'light');
  } else {
    body.classList.add('dark');
    isDarkMode = true;
    // Save to localStorage
    localStorage.setItem('theme', 'dark');
  }
}

// Mobile menu
function toggleMobileMenu() {
  var menu = document.getElementById('mobile-menu');
  var icon = document.getElementById('menu-icon');
  
  if (mobileMenuOpen) {
    menu.classList.remove('show');
    icon.className = 'fas fa-bars';
    mobileMenuOpen = false;
  } else {
    menu.classList.add('show');
    icon.className = 'fas fa-times';
    mobileMenuOpen = true;
  }
}

// Scroll function with smooth animation
function scrollToSection(sectionId) {
  var element = document.getElementById(sectionId);
  if (element) {
    // Calculate position accounting for fixed header
    var headerHeight = 80;
    var elementPosition = element.offsetTop - headerHeight;
    
    window.scrollTo({
      top: elementPosition,
      behavior: 'smooth'
    });
    
    // Close mobile menu if open
    if (mobileMenuOpen) {
      setTimeout(function() {
        var menu = document.getElementById('mobile-menu');
        var icon = document.getElementById('menu-icon');
        menu.classList.remove('show');
        icon.className = 'fas fa-bars';
        mobileMenuOpen = false;
      }, 100);
    }
  }
}

// Scroll to top
function scrollToTop() {
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Form submission
document.addEventListener('DOMContentLoaded', function() {
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      
      var submitBtn = document.getElementById('submit-btn');
      var status = document.getElementById('form-status');
      
      // Loading state
      submitBtn.innerHTML = '<div class="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></div><span>Sending...</span>';
      submitBtn.disabled = true;
      
      // Fake submission
      setTimeout(function() {
        status.textContent = 'Message sent successfully! I\'ll get back to you soon.';
        status.className = 'text-green-600 dark:text-green-400 text-center font-medium';
        status.classList.remove('hidden');
        
        // Reset
        form.reset();
        submitBtn.innerHTML = '<span>Send Message</span>';
        submitBtn.disabled = false;
        
        // Hide message
        setTimeout(function() {
          status.classList.add('hidden');
        }, 5000);
      }, 1000);
    });
  }

  // Load saved theme
  var savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.body.classList.remove('dark');
    isDarkMode = false;
  }
});