let stars=document.getElementById("stars");
let moon=document.getElementById("moon");
let mountains3=document.getElementById("mountains3");
let mountains4=document.getElementById("mountains4");
let river=document.getElementById("river");
let boat=document.getElementById("boat");
let mytext=document.querySelector(".main h2")

window.onscroll=function(){
    let value=this.scrollY

    stars.style.left       =       value + 'px';
    moon.style.top         =       value * 4 + 'px';
    mountains3.style.top   =       value * 2 + 'px';
    mountains4.style.top   =       value * 1.2 + 'px';
    river.style.top        =       value + 'px';
    boat.style.top         =       value + 'px';
    boat.style.left        =       value * 2 + 'px';
    mytext.style.fontSize  =       value + 'px';

    if(scrollY >= 85){
        mytext.style.fontSize=85+'px';
        if(scrollY >= 500){
            mytext.style.display='none';
        }
        else{
            mytext.style.display='block';
        }
    }

    if(scrollY >= 103){
        document.querySelector('.main').style.backgroundImage='linear-gradient(#376281 ,#10001f)';
    }else{
        document.querySelector('.main').style.backgroundImage='linear-gradient(to bottom,#36024d 30%,#290167ff)';
    }
    
}