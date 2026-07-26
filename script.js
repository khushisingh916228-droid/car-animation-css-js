var audio = document.createElement('audio');
   document.body.appendChild(audio);
   audio.setAttribute('src', 'sound.mp3');
   audio.loop = true;

   document.body.addEventListener('click', function() {
       audio.play();
   }, { once: true });