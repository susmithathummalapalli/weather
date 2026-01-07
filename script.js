// console.log(document.body);
// const a = document.getElementById("a");
// console.log(a);

// a.style.background = "lightblue";
// a.style.color = "black";
// a.style.fontSize = "30px";
// a.style.textAlign = "center";
// a.style.marginBlock = "20px";
// a.style.paddingBlock = "10px";
// a.style.borderRadius = "10px";
// a.style.blockSize = "50px";

// const containers = document.getElementsByClassName("container");
// console.log(containers);

// for (let i = 0; i < containers.length; i++) {
//   containers[i].style.background = "lightgreen"; 
//   containers[i].style.height = "50px";           
//   containers[i].style.margin = "5px";
//   containers[i].style.borderRadius = "5px";
//   containers[i].style.textAlign = "center";
//   containers[i].style.lineHeight = "50px";        
// }

// const buttons = document.getElementsByTagName("button");
// buttons[0].style.background = "green";
// buttons[1].style.background = "red";
// buttons[2].style.background = "orange";

// document.querySelector(".container").style.background = "yellow";
  
// const allButtons = document.querySelectorAll("button");
// allButtons.forEach((item) => {
//   item.style.color = "white";
//   item.style.padding = "10px 20px";
//   item.style.margin = "5px";
//   item.style.border = "none";
//   item.style.borderRadius = "5px";
//   item.style.cursor = "pointer";
// });

// // Add click events to buttons
// buttons[0].addEventListener("click", () => {
//   alert("Button 1 clicked!");
// });

// buttons[1].addEventListener("click", () => {
//   alert("Button 2 clicked!");
// });

// buttons[2].addEventListener("click", () => {
//   alert("Button 3 clicked!");
// // });
// const textvisible = document.getElementById("textvisible");
// // textvisible.textvisible = "this text is visible"
// const a =document.querySelector("#a");


// // innerText.innerHtml = <p>this is the inner html</p>
// innerText.a= `<h1>this is inner html</h1>
//         <p>ytdfghuioiuytrdfghjio9876rfghui876tghu7y</p>

//     <img src="../../IMAGES/boostrap.jpg" alt=""></img>`


//  varable
//const maincard = document.getElementById("maincard")
//const card = document.createElement('div')
//card.setAttribute('class','carddata')
//card.innerHTML = "<h1> this the appended data</h1>"
//maincard.appendChild(card)
//const alertBtn=document.getElementById("alertBtn")
//addEventListener('dbclick',()=>{
  //const name="adam"
  //alert('hello,${name}')
//})
const fetchData = async (cityname) => {
  const APIkey = '925cc7fcb54f8a2cfb269b4893a091a1';
  const error = document.getElementById("error");
  const output = document.getElementById("output");

  const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${cityname}&appid=${APIkey}&units=metric`
  );

  if (!response.ok) {
    error.textContent = 'failed to fetch';
    return;
  }

  const data = await response.json();
  console.log(data);

  output.textContent =
    "City: " + data.name +
    " | Temp: " + data.main.temp + "°C";
};

const callerFun = () => {
  const searchInput = document.getElementById("searchInput").value.trim();
  const error = document.getElementById("error");

  error.style.color = 'red';

  if (!searchInput) {
    error.textContent = "enter city name";
    return;
  }

  console.log(searchInput);
  fetchData(searchInput);
};
