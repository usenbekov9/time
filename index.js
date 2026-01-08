// const genres = ["Horror", "Fantasy", "Comedy", "Drama", "Action", "Romance"];
// for (let i = 0; i < genres.length; i++) {
// const button = document.createElement('button');
// document.body.appendChild(button);
// button.innerText = (genres[i]);
// button.addEventListener('click', function() {
//     console.log(`You selected ${genres[i]} genre`);
// });
// }
// console.log(button);     
// setInterval(() => {
//     const date = new Date();
//     console.log(date.toLocaleTimeString());
// }, 1000);
// setTimeout(() => {
//     console.log('This message is shown after 3 seconds');
// }, 3000);
let time = 57;
let minutes = 0;
let isTime = false
const buttonStart = document.querySelector("button");
const h3El = document.querySelector("h3");

buttonStart.onclick = () => {
    if (isTime) return
    isTime = true
    setInterval(() => {
        console.log(++time);
        h3El.innerText = `00:${time.toString().padStart(2, '0')}`; // 00:00:01
        if (time >= 59) {
            time = 0;
            minutes++;
        }
        h3El.innerText = `${minutes.toString().padStart(2, '0')}:${time.toString().padStart(2, '0')}`;
    }, 1000);
};






