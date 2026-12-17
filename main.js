window.onload = NotificationPermision();

let SecondsLet = 300;
function Seconds() {
    setInterval(() => {
        SecondsLet -= 1;
        const SecondsSpan = document.getElementById('CountDown');
        SecondsSpan.innerHTML = SecondsLet;
    }, 1000);
};

function timer(time) {
    const element = document.createElement('div');
    element.style.width = '120px';
    element.style.height = '120px';
    element.style.backgroundColor = "white";
    element.style.borderRadius = "100px";
    element.style.border = "black 3px solid"
    element.style.color = "black";
    element.style.textAlign = "center";
    element.style.alignContent = "center";
    element.style.fontFamily = "'Gill Sans', 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif";
    element.style.fontSize = "22.5px";
    element.style.display = "inline-block";
    element.style.postion = "Relative";
    element.style.margin = "4px";
    document.getElementById('container').appendChild(element);
     let counter = time;
     const timer = setInterval(() => {
        let hours = Math.floor(counter / 3600);
        hours = String(hours).padStart(2, '0');
        let minutes = Math.floor(counter % 3600 / 60);
        minutes = String(minutes).padStart(2, '0');
        let seconds = counter % 60;
        seconds = String(seconds).padStart(2, '0');
        let timef = `${hours}:${minutes}:${seconds}`;
        element.textContent = timef;
        counter -= 1;
        if (counter < 1) {
            counter = time;
                    new Notification("Timer⏲️", {
    body: "The timer has passed, it's time to do the exercise",
});
        }
     }, 1000)
     return {
        timer: timer,
        element: element
     }
}

function NotificationPermision() {
    Notification.requestPermission().then(permission => {
    console.log(permission);
});
}
const Create = document.getElementById('Create');
Create.addEventListener("click", () => {
    const HoursInp = document.getElementById('Hours').value * 3600;
const MinsInp = document.getElementById('Minutes').value * 60;
const SecsInp = document.getElementById('Seconds').value * 1;
//var timef = `${HoursInp}:${MinsInp}:${SecsInp}`;
    let time = 0;
    time = HoursInp + MinsInp + SecsInp;
    console.log(MinsInp)
    timer(time);
});

const Add = document.getElementById('AddButton');
const TimerScreen = document.getElementById('AddTimerScreen')
Add.addEventListener("click", () =>{
    TimerScreen.style.transform = "scale(1)";
});
const Close = document.getElementById('CloseAddTimerScreen');
Close.addEventListener("click", () =>{
    AddTimerScreenClose()
});
function AddTimerScreenClose() {
    TimerScreen.style.transform = "scale(0)";
};