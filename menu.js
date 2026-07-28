document.addEventListener(
"DOMContentLoaded",
()=>{


const botonMenu =
document.getElementById("menuBtn");


const menu =
document.getElementById("menu");



if(!botonMenu || !menu){

    return;

}



botonMenu.addEventListener(
"click",
()=>{


    menu.classList.toggle(
    "activo"
    );


});




const enlaces =
menu.querySelectorAll("a");



enlaces.forEach(enlace=>{


    enlace.addEventListener(
    "click",
    ()=>{


        menu.classList.remove(
        "activo"
        );


    });


});




document.addEventListener(
"click",
(evento)=>{


    if(

    !menu.contains(evento.target)

    &&

    !botonMenu.contains(evento.target)

    ){

        menu.classList.remove(
        "activo"
        );

    }


});


});