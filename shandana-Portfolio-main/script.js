
  // Mobile menu toggle functionality
  const menuIcon = document.getElementById('menuIcon');
  const nav = document.getElementById('nav');
  
  menuIcon.addEventListener('click', () => {
    nav.classList.toggle('active');
    
    // Change icon based on menu state
    const icon = menuIcon.querySelector('i');
    if (nav.classList.contains('active')) {
      icon.classList.remove('fa-bars');
      icon.classList.add('fa-times');
    } else {
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    }
  });
  
  // Close menu when clicking on a link
  const navLinks = document.querySelectorAll('nav ul li a');
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('active');
      const icon = menuIcon.querySelector('i');
      icon.classList.remove('fa-times');
      icon.classList.add('fa-bars');
    });
  });