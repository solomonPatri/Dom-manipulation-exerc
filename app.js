
    let hidebutton = document.querySelector('#toggleList');
    let btnDescription=document.querySelector("#btn-desc")
    let lista= document.querySelector('.list');
    let paragraf=document.querySelector('#new-title');
    let inputdesc=document.querySelector('#inpt-desc');

    let valdinput = document.querySelector('.eroare-desc-inpt');

    console.log(hidebutton);
    console.log(lista);

    hidebutton.addEventListener('click',e=>{

        lista.classList.toggle("hide");
      
        if(lista.classList.contains("hide")){

            hidebutton.textContent="show";
        }else{

            hidebutton.textContent="hide";
        }
    });


    btnDescription.addEventListener("click",(ev)=>{




    });
   
    btnDescription.addEventListener('click',ev=>{
        const valoarea= inputdesc.value;


       
    })

   
