$(document).ready(function(){
  $('.header').height($(window).height());
})

document.getElementById('scrollBtn').addEventListener('click', () => {
  document.getElementById('target-section').scrollIntoView({ behavior: 'smooth' });
});