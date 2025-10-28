
const modeIcon = document.getElementById('mode-icon');
const imagemTema = document.getElementById('imagemTema');
const login = document.getElementById('login');
const pesquisa = document.getElementById('pesquisa')

modeIcon.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');

  if (modeIcon.classList.contains('fa-moon')) {
    modeIcon.classList.remove('fa-moon');
    modeIcon.classList.add('fa-sun');
   
    imagemTema.src = "imagem/claroo.jpg";
  } else {
    modeIcon.classList.remove('fa-sun');
    modeIcon.classList.add('fa-moon');
   
    imagemTema.src = "imagem/escuro.jpg";
  }
});

function mudarTamanho(){
    if (window.innerWidth >= 768){
            login.innerText = 'Login'
            pesquisa.innerText = 'Pesquisa'
    }else{
        login.innerText = ''
        pesquisa.innerText = ''
    }
}

