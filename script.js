function isMobileDevice() {
  return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
}

window.addEventListener('load', () => {
  if (isMobileDevice()) {
    document.body.classList.add('mobile');
  } else {
    document.body.classList.add('desktop');
  }
});
