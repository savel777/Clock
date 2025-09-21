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



