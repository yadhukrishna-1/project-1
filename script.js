window.addEventListener('scroll', () => {
  const navbar = document.getElementById('navbar');

  if (window.scrollY > 800) {
    navbar.classList.add('scrolled-more');
    navbar.classList.remove('scrolled');
  } 
  else if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
    navbar.classList.remove('scrolled-more');
  } 
  else {
    navbar.classList.remove('scrolled', 'scrolled-more');
  }
});


// <!-- content-5-script -->

function showContent(id, clickedElement) {
  // Hide all content sections
  for (let i = 1; i <= 4; i++) {
    document.getElementById(`content-${i}`).classList.add('d-none');
  }
  // Show selected content
  document.getElementById(`content-${id}`).classList.remove('d-none');
  // Remove active class from all clickable boxes
  const allBoxes = document.querySelectorAll('.clickable-box');
  allBoxes.forEach(box => box.classList.remove('active-box'));
  // Add active class to clicked box
  clickedElement.classList.add('active-box');
}


