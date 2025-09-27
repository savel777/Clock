getTime();
function getTime(){
    var currentTime=new Date();
    var hoursHTML=document.getElementById("hours");
    var minutesHTML=document.getElementById("minutes");
    var secondHTML=document.getElementById("seconds");
    hoursHTML.innerHTML=currentTime.getHours();
    minutesHTML.innerHTML=currentTime.getMinutes();
    secondHTML.innerHTML=currentTime.getSeconds();
    if(hoursHTML.innerHTML<10){
        hoursHTML.innerHTML="0"+hoursHTML.innerHTML;
    }
    if(minutesHTML.innerHTML<10){
        minutesHTML.innerHTML="0"+minutesHTML.innerHTML;
    }
    if(secondHTML.innerHTML<10){
        secondHTML.innerHTML="0"+secondHTML.innerHTML;
    }
    setTimeout(getTime,1000);
}

function Font1(){
    document.querySelectorAll(".section").forEach(el =>{
        el.style.setProperty("font-family","SUSE Mono");
    })
}
function Font2(){
    document.querySelectorAll(".section").forEach(el=>{
        el.style.setProperty("font-family","Oswald");
    })
}
function Font3() {
    document.querySelectorAll(".section").forEach(el => {
        el.style.setProperty("font-Family", "Playfair Display");
    })
}
    function plusFont(){
        var x =window.getComputedStyle(document.getElementById("hours")).fontSize;
        var y =parseFloat(x);
        document.getElementById("hours").style.fontSize = (y+1)+"px";
        document.getElementById("minutes").style.fontSize = (y+1)+"px";
        document.getElementById("seconds").style.fontSize = (y+1)+"px";
    }
    function minusFont(){
        var x =window.getComputedStyle(document.getElementById("hours")).fontSize;
        var y =parseFloat(x);
        document.getElementById("hours").style.fontSize = (y-1)+"px";
        document.getElementById("minutes").style.fontSize = (y-1)+"px";
        document.getElementById("seconds").style.fontSize = (y-1)+"px";
    }




