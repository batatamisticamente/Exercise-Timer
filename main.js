window.onload = NotificationPermision(); Timer1(); Seconds();

let SecondsLet = 300;
function Seconds() {
    setInterval(() => {
        SecondsLet -= 1;
        const SecondsSpan = document.getElementById('CountDown');
        SecondsSpan.innerHTML = SecondsLet;
    }, 1000);
};

function Timer1() {
    setInterval(() => {
new Notification("Train!💪", {
    body: "The timer has passed, it's time to do the exercise",
});
SecondsLet = 300;
    }, 300000);
};

function NotificationPermision() {
    Notification.requestPermission().then(permission => {
    console.log(permission);
});
}