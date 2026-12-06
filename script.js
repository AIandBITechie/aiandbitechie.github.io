'use strict';
const printButton = document.getElementById('print');
let openStates = [];
window.addEventListener('beforeprint', () => {
  openStates = Array.from(document.querySelectorAll('details'), item => item.open);
  document.querySelectorAll('details').forEach(item => { item.open = true; });
});
window.addEventListener('afterprint', () => {
  document.querySelectorAll('details').forEach((item, index) => { item.open = openStates[index] ?? false; });
});
printButton?.addEventListener('click', () => window.print());
