// const BASE_URL =  "https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies";
const BASE_URL = "https://latest.currency-api.pages.dev/v1/currencies";

let dropdowns = document.querySelectorAll('.dropdown select');
let btn = document.querySelector('.exchange');
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".message");


for (let opt of dropdowns){
    for(let code in countryList){
    let soption = document.createElement('option');
    soption.innerText = code;
    if(opt.name === "from" && soption.innerText === "USD"){
        soption.selected = "selected";
    } else if (opt.name === "to" && soption.innerText === "INR"){
        soption.selected = "selected";
    }
    opt.append(soption);
    }
    opt.addEventListener("change",(e)=>{
        selectFlag(e.target);
    })
}

function selectFlag(ele){
    let code = ele.value;
    let flag = countryList[code]; 
    let newImg = `https://flagsapi.com/${flag}/flat/64.png`;
    let img = ele.parentElement.querySelector("img");
    img.src = newImg;
}

async function updateRate() {
    let amount = document.querySelector('.amount input').value;
    let URL = `${BASE_URL}/${fromCurr.value.toLowerCase()}.json`;
    let response = await fetch(URL);
    let data = await response.json();
    let rate = data[fromCurr.value.toLowerCase()][toCurr.value.toLowerCase()]
    let finalAmount = amount * rate;
    msg.innerText = `${amount} ${fromCurr.value} = ${rate} ${toCurr.value}`
} 

btn.addEventListener('click',(evt)=>{
    evt.preventDefault();
    updateRate();
})

window.addEventListener("load", () => {
  updateRate();
});


