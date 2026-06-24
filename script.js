const menuButton = document.getElementById('menuButton');
const dropdownMenu = document.getElementById('dropdownMenu');


menuButton.addEventListener('click', (event) => {
  dropdownMenu.classList.toggle('show');
  
  event.stopPropagation(); 
});


document.addEventListener('click', (event) => {
  
  if (dropdownMenu.classList.contains('show') && !dropdownMenu.contains(event.target)) {
    dropdownMenu.classList.remove('show');
  }
});


const searchInput = document.getElementById('searchInput');
const sugg__btn = document.querySelectorAll('.sugg__btn');

sugg__btn.forEach(tag => {
  tag.addEventListener('click', (event) => {
    event.preventDefault();
    
    const tagText = tag.textContent.trim();
    
    searchInput.value = tagText;
    
    searchInput.focus();
  });
});
