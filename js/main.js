// smooth hover border on work items
document.querySelectorAll('.work-list li').forEach(li => {
  li.addEventListener('mouseenter', () => li.style.borderColor = 'transparent');
  li.addEventListener('mouseleave', () => li.style.borderColor = '');
});
