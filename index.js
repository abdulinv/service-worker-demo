const btn = document.getElementById('check-main-js');
console.log(btn)
btn.addEventListener('click', () => {
  console.log('Main JS is working!');
  alert('main.js is linked properly!');
}); 
console.log('Hello from main.js');


if ('serviceWorker' in navigator) {
  navigator.serviceWorker
    .register('/service-worker.js')
    .then((registration) => {
      console.log('✅ Service Worker registered:', registration);
    })
    .catch((error) => {
      console.log('❌ Registration failed:', error);
    });
} else {
  console.log('Service Worker not supported in this browser.');
}