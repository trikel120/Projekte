let ratedieZahl = Math.round(Math.random() * 50);
let tries = 0;

function dieZahlraten() {
    tries= tries + 1;
    displayTries.innerHTML = 'Versuche: ' + tries;

if(ratedieZahl == myNumber.value) {
    headline.innerHTML = 'Du hast gewonnen !!!';
}
if(ratedieZahl > myNumber.value) {
    headline.innerHTML = 'Die Zahl ist größer !!!';
}
if(ratedieZahl < myNumber.value) {
    headline.innerHTML = 'Die Zahl ist kleiner !!!';
}
myNumber.value = ''
}