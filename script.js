function mascara_telefone ()
        {
           //limitador
         var tel = document.getElementById("telefone").value
            console.log(tel)
          tel=tel.slice(0,14) //(pode limitar a quantidade de char na entrada pelo java script)
            console.log(tel)
          document.getElementById("telefone").value=tel
     tel=document.getElementById("telefone").value.slice(0,10)
            console.log(tel)
           
            //máscara
            var tel_formatado = document.getElementById("telefone").value
            if (tel_formatado[0]!="(")
            {
                if(tel_formatado[0]!=undefined)
                {
                    document.getElementById("telefone").value="("+tel_formatado[0];
                }
            }

            if (tel_formatado[3]!=")")
            {
                if(tel_formatado[3]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,3)+")"+tel_formatado[3]
                }
            }

            if (tel_formatado[9]!="-")
            {
                if(tel_formatado[9]!=undefined)
                {
                    document.getElementById("telefone").value=tel_formatado.slice(0,9)+"-"+tel_formatado[9]
                }
            }
}


// Scroll reveal for bloco-sobremim, bloco-habilidades and bloco-contato
document.addEventListener('DOMContentLoaded', function () {
  const selectors = [
    '.bloco-sobremim',
    '.bloco-habilidades',
    '.bloco-contato',
    '.bloco-projeto'
  ];

  const elements = selectors
    .map(s => Array.from(document.querySelectorAll(s)))
    .reduce((acc, list) => acc.concat(list), []);

  if (!('IntersectionObserver' in window)) {
    // Fallback: just add active class
    elements.forEach(el => el.classList.add('reveal', 'active'));
    return;
  }

  // Add base class
  elements.forEach(el => el.classList.add('reveal'));

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.15
  };

  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      } else {
        // remove active when leaving viewport (so it can animate again when re-entering)
        entry.target.classList.remove('active');
      }
    });
  }, observerOptions);

  elements.forEach(el => io.observe(el));
});

let checar = document.getElementById("check")

checar.addEventListener("click", ()=>{
  document.body.classList.toggle("dark-mode")
})

function abrirModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.showModal();
    document.body.classList.add('no-scroll'); 
  }
}

function fecharModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) {
    modal.close();
    document.body.classList.remove('no-scroll'); 
  }
}
