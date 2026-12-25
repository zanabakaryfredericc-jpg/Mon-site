document.addEventListener('DOMContentLoaded', () => {
  // 1. Gestion interactive des indicateurs du slider (Hero)
  const numbers = document.querySelectorAll('.slider-indicator .num');
  
  numbers.forEach((num) => {
    num.addEventListener('click', () => {
      // Retire la classe active de tous les numéros
      numbers.forEach(n => n.classList.remove('active'));
      // Ajoute la classe active au numéro cliqué
      num.classList.add('active');
      
      console.log(`Slide sélectionné : ${num.textContent}`);
      // Vous pouvez ajouter ici une logique pour changer l'image de fond du hero dynamiquement
    });
  });

  // 2. Interaction pour le bouton de lecture de la vidéo du Boloye
  const playBtn = document.querySelector('.play-video-btn');
  
  if (playBtn) {
    playBtn.addEventListener('click', () => {
      alert("Chargement de la vidéo immersive de la danse du Boloye... Préparez-vous au spectacle !");
      // Ici, vous pourriez intégrer l'ouverture d'une modale vidéo HTML5 / YouTube
    });
  }

  // 3. Effet simple de survol / interaction sur le texte "SWIPE"
  const swipeText = document.querySelector('.swipe-text');
  if (swipeText) {
    swipeText.addEventListener('click', () => {
      window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    });
  }
});document.addEventListener('DOMContentLoaded', () => {
  // 1. Gestion interactive des indicateurs du slider (Hero)
  const numbers = document.querySelectorAll('.slider-indicator .num');
  
  numbers.forEach((num) => {
    num.addEventListener('click', () => {
      // Retire la classe active de tous les numéros
      numbers.forEach(n => n.classList.remove('active'));
      // Ajoute la classe active au numéro cliqué
      num.classList.add('active');
      
      console.log(`Slide sélectionné : ${num.textContent}`);
      // Vous pouvez ajouter ici une logique pour changer l'image de fond du hero dynamiquement
    });
  });

  // 2. Interaction pour le bouton de lecture de la vidéo du Boloye
  const playBtn = document.querySelector('.play-video-btn');
  const boloyeVideo=document.querySelector('.boloye-video');
  const videoId ='88jfUFRadBQ';

  if (playBtn && boloyeVideo) {
    playBtn.addEventListener('click', () => {
      boloyeVideo.src=`https://WWW.youtube.com/embed/${videoId}?autoplay=1`;
      boloyeVideo.hidden = false;
      boloyeVideo.scrollIntoView({ behavior:'smooth', block:'center'})
      
      // Ici, vous pourriez intégrer l'ouverture d'une modale vidéo HTML5 / YouTube
    });
  }

  // 3. Effet simple de survol / interaction sur le texte "SWIPE"
  const swipeText = document.querySelector('.swipe-text');
  if (swipeText) {
    swipeText.addEventListener('click', () => {
      window.scrollBy({
        top: window.innerHeight,
        behavior: 'smooth'
      });
    });
  }
});ss