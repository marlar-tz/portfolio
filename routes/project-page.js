const time = document.getElementById('time');
const date = document.getElementById('date');

const linkedin_objs = document.querySelectorAll('.linkedin');
const github_objs = document.querySelectorAll('.github');


const dropbtn = document.getElementById('dropbtn');
const myDropdown = document.getElementById('myDropdown');
const arrow = document.getElementById('arrow');

const webapp_btn = document.getElementById('web-app-btn');
const frontend_btn = document.getElementById('frontend-btn');
const ml_btn = document.getElementById('ml-btn');
const database_btn = document.getElementById('database-btn');

const web_app = document.querySelectorAll('.web-app');
const frontend = document.querySelectorAll('.frontend');
const machine_learning = document.querySelectorAll('.machine-learning');
const database = document.querySelectorAll('.database');



const menu_modal = document.getElementById('menu-modal');
const menu_btn = document.getElementById('menu-btn');

const close_btn = document.querySelectorAll('.close-btn');

var hide = document.querySelectorAll('.hide');

const items = document.getElementById('items');


// const cards = document.querySelectorAll('.card');
// console.log(cards.length);

function setTimeDate() {
  const now = new Date();
  time.innerText = `${now.getHours() > 12 ? now.getHours() - 12 : now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}:${now.getSeconds()} ${now.getHours() > 12 ? 'PM' : 'AM'}`
  date.innerText = `${now.getMonth() + 1}/${now.getDate()}/${now.getFullYear()}`;
}

setTimeDate();
setInterval(setTimeDate);

dropbtn.addEventListener('click', () => {
  deleteActiveBtn();
  dropbtn.classList.add('active');
  // myDropdown.classList.toggle('show');

  // if (myDropdown.classList.contains('show')) {
   
  //   arrow.innerHTML='<img src="../assets/new-icon/dropdown.png" alt="arrow">';

  // } else {
    
  //   arrow.innerHTML='<img src="../assets/new-icon/side-arrow.png" alt="arrow">';
  // }

  showProjects(web_app, frontend, machine_learning, database);

  hide = document.querySelectorAll('.hide');
  
  items.innerText= `${20 - hide.length}`

});

for (let i = 0; i < close_btn.length; i++) {
  close_btn[i].addEventListener('click', e => {
    window.location.href = "../views/main-page.html";
  })
}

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

// webapp_btn.addEventListener('click',()=>{
//   for(let i=0;i<web_dev.length;i++){
//       web_dev[i].classList.add('hide');
//   }
//   for(let i=0;i<machine_learning.length;i++){
//       machine_learning[i].classList.add('hide');
//   }

//   for(let i=0;i<database.length;i++){
//       database[i].classList.add('hide');
//   }
// })

menu_btn.addEventListener('click',()=>{
  menu_modal.classList.toggle('show-modal');
})


function hideProjects(object1, object2, object3) {
  for (let i = 0; i < object1.length; i++) {
    object1[i].classList.add('hide');
  }
  for (let i = 0; i < object2.length; i++) {
    object2[i].classList.add('hide');
  }

  for (let i = 0; i < object3.length; i++) {
    object3[i].classList.add('hide');
  }
}

function showProjects(object1, object2, object3, object4) {
  for (let i = 0; i < object1.length; i++) {
    object1[i].classList.remove('hide');
  }
  for (let i = 0; i < object2.length; i++) {
    object2[i].classList.remove('hide');
  }

  for (let i = 0; i < object3.length; i++) {
    object3[i].classList.remove('hide');
  }
  for (let i = 0; i < object4.length; i++) {
    object4[i].classList.remove('hide');
  }
}

function deleteActiveBtn() {
  dropbtn.classList.remove('active');
  webapp_btn.classList.remove('active');
  frontend_btn.classList.remove('active');
  ml_btn.classList.remove('active');
  database_btn.classList.remove('active');
}

webapp_btn.addEventListener('click', () => {
  deleteActiveBtn();
  webapp_btn.classList.add('active');

  showProjects(web_app, frontend, machine_learning, database);
  hideProjects(frontend, machine_learning, database);

  hide = document.querySelectorAll('.hide');
  
  items.innerText= `${20 - hide.length}`
  
});

frontend_btn.addEventListener('click', () => {
  deleteActiveBtn();
  frontend_btn.classList.add('active');
  showProjects(web_app, frontend, machine_learning, database);
  hideProjects(web_app, machine_learning, database);

  hide = document.querySelectorAll('.hide');
  
 items.innerText= `${20 - hide.length}`

});

ml_btn.addEventListener('click', () => {
  deleteActiveBtn();
  ml_btn.classList.add('active');
  showProjects(web_app, frontend, machine_learning, database);
  hideProjects(web_app, frontend, database);

  hide = document.querySelectorAll('.hide');
 
  items.innerText= `${20 - hide.length}`

});

database_btn.addEventListener('click', () => {
  deleteActiveBtn();
  database_btn.classList.add('active');
  showProjects(web_app, frontend, machine_learning, database);
  hideProjects(web_app, frontend, machine_learning);

  hide = document.querySelectorAll('.hide');
  
  items.innerText= `${20 - hide.length}`

}
);
