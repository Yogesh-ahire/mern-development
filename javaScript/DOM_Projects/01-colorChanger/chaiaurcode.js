const body = document.querySelector("body");
const button = document.querySelectorAll(".button");
// console.log(button)
button.forEach((btn)=>{
  btn.addEventListener('click', (e)=>{
    // console.log(e.target.id)
    body.style.backgroundColor = e.target.id
  })
})