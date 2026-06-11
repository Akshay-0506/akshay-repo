const modal = document.getElementById('videoModal');
const closeModal = document.getElementById('closeModal');
const videoFrame = document.getElementById('videoFrame');
const videoCards = document.querySelectorAll('.card-video');

const openVideo = (videoUrl) => {
  videoFrame.src = videoUrl;
  modal.classList.remove('hidden');
};

const closeVideo = () => {
  modal.classList.add('hidden');
  videoFrame.src = '';
};

videoCards.forEach((card) => {
  card.addEventListener('click', () => {
    const url = card.getAttribute('data-video');
    openVideo(url);
  });
});

closeModal.addEventListener('click', closeVideo);
modal.addEventListener('click', (event) => {
  if (event.target === modal || event.target.classList.contains('modal-backdrop')) {
    closeVideo();
  }
});

const forms = document.querySelectorAll('.contact-form');
forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    alert('Thanks! Your message has been sent.');
    form.reset();
  });
});
