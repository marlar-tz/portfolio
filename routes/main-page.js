// const secondHand = document.querySelector('.second-hand');
// const minsHand = document.querySelector('.min-hand');
// const hourHand = document.querySelector('.hour-hand');
const time = document.getElementById('time');
const date = document.getElementById('date');
const linkedin_objs = document.querySelectorAll('.linkedin');
const github_objs = document.querySelectorAll('.github');
const project_btn = document.querySelectorAll('.project-btn');

const menu_modal = document.getElementById('menu-modal');
const menu_btn = document.getElementById('menu-btn');
const info_btn = document.getElementById('info-btn');
// const project_btn = document.getElementById('project-btn');

// const show_btn = document.getElementById('show-btn');
// const hide_info = document.getElementById('hide-info');

const resume = document.getElementById('resume-download');

const info_modal = document.getElementById('info-modal');
// const project_modal = document.getElementById('project-modal');

const modal = document.querySelector('.modal');
const info_close_btn = document.getElementById('info-close-btn');
// const pj_close_btn = document.getElementById('pj-close-btn');
const overlay = document.querySelector('.overlay');


const drum_btn = document.getElementById('drum-btn');
const drum_modal = document.getElementById('drum-modal');
const d_close_btn = document.getElementById('d-close-btn');



// function setDate() {
//   const now = new Date();

//   const seconds = now.getSeconds();
//   const secondsDegrees = ((seconds / 60) * 360) + 90;
//   secondHand.style.transform = `rotate(${secondsDegrees}deg)`;

//   const mins = now.getMinutes();
//   const minsDegrees = ((mins / 60) * 360) + ((seconds / 60) * 6) + 90;
//   minsHand.style.transform = `rotate(${minsDegrees}deg)`;

//   const hour = now.getHours();
//   const hourDegrees = ((hour / 12) * 360) + ((mins / 60) * 30) + 90;
//   hourHand.style.transform = `rotate(${hourDegrees}deg)`;
// }

// setInterval(setDate, 1000);

// setDate();

function setTimeDate() {
  const now = new Date();
  // console.log(now.getHours() > 12 ? 'PM' : 'AM');
  // console.log(now.getMinutes().toString().padStart(2, '0'));
  // console.log((now.getHours()-12).toString().padStart(2, '0'))
  // console.log(now.getMilliseconds());
  time.innerText = `${now.getHours() > 12 ? now.getHours() - 12 : now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds()} ${now.getHours() > 12 ? 'PM' : 'AM'}`
  date.innerText = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;
}

setTimeDate();
setInterval(setTimeDate);


// show_btn.addEventListener('click',()=>{
//   hide_info.classList.toggle('show');
// })

for (let i = 0; i < linkedin_objs.length; i++) {
  linkedin_objs[i].addEventListener('click', e => {
    window.location.href = 'https://www.linkedin.com/in/marlar-thein-zaw';
  })
}

for (let i = 0; i < github_objs.length; i++) {
  github_objs[i].addEventListener('click', e => {
    window.location.href = 'https://github.com/marlar-tz';
  })
}

for (let i = 0; i < project_btn.length; i++) {
  project_btn[i].addEventListener('click', e => {
    // project_modal.classList.add('show-modal');
    window.location.href = "../views/projects-page.html";
  })
}

// for (let i = 0; i < menu_obj.length; i++) {
//   menu_obj[i].addEventListener('click', () => {
//     menu_modal.classList.toggle('show-modal');
//   })
// }

menu_btn.addEventListener('click', () => {
  menu_modal.classList.toggle('show-modal');
})


info_btn.addEventListener('click', () => {
  overlay.classList.add('hidden');
  info_modal.classList.add('show-modal');

});

drum_btn.addEventListener('click', () => {
  drum_modal.classList.add('show-modal')
});





resume.addEventListener('click', () => {
  const fileUrl = '../assets/resume-folder/Resume.pdf';
  const fileName = 'resume.pdf';

  const link = document.createElement('a');
  link.href = fileUrl;
  link.download = fileName;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
})


// const closeModal = function(modalId){
//   const modal = document.getElementById(modalId);
//   if(modal){
//     modal.classList.remove('show-modal');
//   }

// }

// for(let i=0;i<close_btns.length;i++){
//   close_btns[i].addEventListener('click',function(){
//     var modalId = i === 0 ? 'info_modal' : 'project_modal';
//     closeModal(modalId);
//   });
// }




// close_btn.addEventListener('click', () => {
//   const pre = close_btn.parentElement;
//   print(pre);
//   if (info_modal) {
//     info_modal.classList.remove('show-modal');
//   } else {
//     project_modal.classList.remove('show-modal');
//   }
// }
// );

info_close_btn.addEventListener('click', e => {
  overlay.classList.remove('hidden');
  info_modal.classList.remove('show-modal');

})


d_close_btn.addEventListener('click', e => {
  drum_modal.classList.remove('show-modal');
})


// Drum

function removeTransition(e) {



  if (e.propertyName !== 'transform') return;
  e.target.classList.remove('a-playing');
  e.target.classList.remove('s-playing');
  e.target.classList.remove('d-playing');
  e.target.classList.remove('f-playing');
  e.target.classList.remove('g-playing');
  e.target.classList.remove('h-playing');
  e.target.classList.remove('j-playing');
  e.target.classList.remove('k-playing');
  e.target.classList.remove('l-playing');

}

function playSound(e) {
  const audio = document.querySelector(`audio[data-key="${e.keyCode}"]`);
  const key = document.querySelector(`div[data-key="${e.keyCode}"]`);
  if (!audio) return;

  // key.classList.add('playing');
  audio.currentTime = 0;
  if (drum_modal.classList.contains('show-modal')) {
    audio.play();

    switch (e.keyCode) {
      case 65:
        key.classList.add('a-playing');
        break;

      case 83:
        key.classList.add('s-playing');
        break;

      case 68:
        key.classList.add('d-playing');
        break;

      case 70:
        key.classList.add('f-playing');
        break;

      case 71:
        key.classList.add('g-playing');
        break;

      case 72:
        key.classList.add('h-playing');
        break;

      case 74:
        key.classList.add('j-playing');
        break;

      case 75:
        key.classList.add('k-playing');
        break;

      case 76:
        key.classList.add('l-playing');
        break;


      default:
        break;
    }

  }

}

const keys = Array.from(document.querySelectorAll('.key'));
keys.forEach(key => key.addEventListener('transitionend', removeTransition));
window.addEventListener('keydown', playSound);


// End of Drum




// window.addEventListener('click', e => {
//   e.target == info_modal ? info_modal.classList.remove('show-modal') : false;
//   // e.target == drum_modal ? drum_modal.classList.remove('show-modal') : false;

// }
// );


// Close modal when clicking outside modal (on overlay or info-modal background)
window.addEventListener('click', (e) => {
  // Check if the clicked element is the overlay or info_modal (but not modal box itself)
  if (
    e.target === overlay ||
    (e.target === info_modal && !e.target.closest('.modal'))
  ) {
    overlay.classList.add('hidden');
    info_modal.classList.remove('show-modal');
  }
});