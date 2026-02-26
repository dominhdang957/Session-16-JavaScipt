const countButtonClick = document.querySelector("#countButton");
const countText = document.querySelector("#count")
let totalClick = 0;
countButtonClick.addEventListener("click", (event) => {
    totalClick++;
    countText.innerText = totalClick;

})