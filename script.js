let frase =
"Amor, meu universo fica mais bonito com você 💙";


let i=0;


function escrever(){


if(i < frase.length){


document.getElementById("texto").innerHTML += frase[i];


i++;


setTimeout(escrever,70);


}


}


escrever();







function abrir(){


document.getElementById("carta")
.style.display="block";


explodirCoracoes();


chuvaCoracoes();


formarCoracao();

}




// EXPLOSÃO

function explodirCoracoes(){


for(let i=0;i<40;i++){


let h=document.createElement("div");


h.innerHTML="💙";


h.style.position="fixed";

h.style.left="50%";

h.style.top="50%";

h.style.fontSize="25px";

h.style.zIndex="99";


document.body.appendChild(h);



let x=(Math.random()-0.5)*600;

let y=(Math.random()-0.5)*600;



h.animate([

{

transform:"translate(0,0)",

opacity:1

},


{

transform:`translate(${x}px,${y}px)`,

opacity:0

}


],{

duration:1200

});



setTimeout(()=>h.remove(),1200);


}


}








// CHUVA

function chuvaCoracoes(){


for(let i=0;i<100;i++){


let h=document.createElement("div");


h.innerHTML="💙";


h.style.position="fixed";


h.style.top="-30px";


h.style.left=Math.random()*100+"%";


h.style.fontSize=
Math.random()*25+15+"px";


h.style.zIndex="99";


h.style.animation=
"cair 4s linear";


document.body.appendChild(h);



setTimeout(()=>h.remove(),4000);


}


}









// ESTRELAS FORMAM CORAÇÃO

function formarCoracao(){


for(let i=0;i<150;i++){


let estrela=document.createElement("div");


estrela.innerHTML="✨";


estrela.style.position="fixed";


estrela.style.left="50%";

estrela.style.top="50%";


estrela.style.fontSize="15px";


estrela.style.zIndex="20";



document.body.appendChild(estrela);



let t=Math.random()*Math.PI*2;



let x=
16*Math.pow(Math.sin(t),3);



let y=
13*Math.cos(t)
-5*Math.cos(2*t)
-2*Math.cos(3*t)
-Math.cos(4*t);




estrela.animate([


{

transform:"translate(0,0)",

opacity:0

},


{

transform:
`translate(${x*18}px,${-y*18}px)`,

opacity:1

}


],{


duration:2500,

fill:"forwards"


});



setTimeout(()=>estrela.remove(),6000);


}






let final=document.createElement("div");


final.innerHTML="EU TE AMO 💙";


final.style.position="fixed";

final.style.left="50%";

final.style.top="50%";


final.style.transform=
"translate(-50%,-50%)";


final.style.fontSize="55px";


final.style.color="#00aaff";


final.style.textShadow=
"0 0 40px #008cff";


final.style.zIndex="30";


final.style.animation=
"aparecer 3s";



document.body.appendChild(final);



setTimeout(()=>final.remove(),6000);



}







let estilo=document.createElement("style");


estilo.innerHTML=`

@keyframes cair{

0%{

transform:translateY(0) rotate(0deg);

}


100%{

transform:translateY(110vh) rotate(360deg);

}

}



@keyframes aparecer{


from{

opacity:0;

transform:
translate(-50%,-50%)
scale(.2);

}


to{

opacity:1;

transform:
translate(-50%,-50%)
scale(1);

}


}

`;


document.head.appendChild(estilo);