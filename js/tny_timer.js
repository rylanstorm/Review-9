"use strict";
/*
   New Perspectives on HTML5 and CSS3, 7th Edition
   Tutorial 9
   Review Assignment

   Event Timer
   Author: Rylan McCarty
   Date: 12/9/2026

*/
/* run clock function every second */
showClock();
setInterval(showClock, 1000);

/* makes the clock work */
function showClock() {
   /* set the current date and time */
   var thisDay = new Date();
   /* and then set the variables to a string or something */
   var localDate = thisDay.toLocaleDateString();
   var localTime = thisDay.toLocaleTimeString();
   /* sets html clock to string values */
   document.getElementById("currentTime").innerHTML = "<span>" + localDate + "</span><span>" + localTime + "</span>";
   /* finds time till next 4th of july */
   var j4Date = nextJuly4(thisDay);
   /* sets time to 9pm on the 4th of july then calculates the time left */
   j4Date.setHours(21);
   var days = (j4Date - thisDay) / (1000 * 60 * 60 * 24);
   var hrs = (days - Math.floor(days)) * 24;
   var mins = (hrs - Math.floor(hrs)) * 60;
   var secs = (mins - Math.floor(mins)) * 60;
   /* displays the rounded time left as text */
   document.getElementById("dLeft").textContent = Math.floor(days);
   document.getElementById("hLeft").textContent = Math.floor(hrs);
   document.getElementById("mLeft").textContent = Math.floor(mins);
   document.getElementById("sLeft").textContent = Math.floor(secs);
}

function nextJuly4(currentDate) {
   var cYear = currentDate.getFullYear();
   var jDate = new Date("July 4, 2018");
   jDate.setFullYear(cYear);
   if ((jDate - currentDate) < 0) jDate.setFullYear(cYear + 1);
   return jDate;
}