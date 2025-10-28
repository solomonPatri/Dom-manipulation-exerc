
    let hidebutton = document.querySelector('#toggleList');
    let btnDescription=document.querySelector("#btn-desc")
    let lista= document.querySelector('.list');
    let paragraf=document.querySelector('#new-title');
    let inputdesc=document.querySelector('#inpt-desc');
    let errDesc=document.querySelector("#err-desc");
    let inputItem = document.querySelector('#input-item');
    let btnItem =document.querySelector('#button-item');
    let containerCards=document.querySelector(".container-cards");
    let btnremovelist = document.querySelector('.remove');
    let erroritem = document.querySelector('#err-item');
    let errorcards = document.querySelector('#err-cards');

    //todo:functie de creare card


    function createItem(text){


        let li=document.createElement("li");

        li.innerHTML=`
                ${text}
                <button class="up">Up</button>
                <button class="down">Down</button>
                <button class="remove">Remove</button></li>
        `



    containerCards.appendChild(li);

    }


   


    hidebutton.addEventListener('click',e=>{

        lista.classList.toggle("hide");
      
        if(lista.classList.contains("hide")){

            hidebutton.textContent="show";
        }else{

            hidebutton.textContent="hide";
        }
    });





 
    btnDescription.addEventListener('click',ev=>{

        const valoarea= inputdesc.value;

        if (valoarea.length > 0) {
          errDesc.classList.add("hide");
          inputdesc.value = "";
          paragraf.textContent = valoarea;
          console.log(paragraf);
        } else {
          errDesc.classList.remove("hide");
        }
       
        

       
    })

   
   
 

    containerCards.addEventListener("click",(ev)=>{
       
            if(ev.target.classList.contains("remove")){

                 let btnRemove= ev.target;
        
                 let card=btnRemove.parentNode;

                containerCards.removeChild(card);
            }

            if(ev.target.classList.contains("up")){
        let btnUp = ev.target;
        let element =  btnUp.parentNode;
        let elementanterior = element.previousElementSibling;

        containerCards.insertBefore(element,elementanterior);
         
             }

            if(ev.target.classList.contains("down")){

        let btndown = ev.target;
        let element = btndown.parentNode;
        let elementurmator = element.nextElementSibling;

        if(elementurmator){

            containerCards.insertBefore(elementurmator,element);
        }else{

            containerCards.insertBefore(element,containerCards.firstElementChild);

        }
             }

             if(containerCards.children.length ==0){

                    errorcards.classList.remove('hide');

            }

    })

    
   btnItem.addEventListener('click',ev=>{

   if(inputItem.value.length>0){

     createItem(inputItem.value);
     inputItem.value = '';

   }else{

    erroritem.classList.remove('hide');

   }

   })


