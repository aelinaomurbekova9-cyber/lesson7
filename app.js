let input = document.getElementById("input2")
let btn = document.getElementById("btn2")
let message = document.querySelector(".text")

function text () {
let taskitem = input.value.trim()
if (taskitem === "") {
input2.value = "";
message.innerHTML = "Cураныч атынызды жазыныз"
message.style.color ="red"
}else if(input2){
message.style.color = "green"
message.innerHTML = "салам" + taskitem
}
}
btn2.addEventListener("click", text)


// let input = document.getElementById("input")
// let btn = document.getElementById("btn")
// let  message = document.querySelector(".message")

// function addtask () {
//   if (input.value <= 5) {
//     message.innerHTML = "5тен кичине"
//     message.style.color ="red"
//     message.style.background = "black"
//      message.style.width = "300px"
//       message.style.margin = "0 auto"
//     message.style.height = "150px"
//    message.style.display = "flex"
//     message.style.alignItems = "center"
//     message.style.justifyContent = "center"
//   } else if (input.value < 10) {
//      message.innerHTML = "10дон кичине"
//       message.style.color ="black"
//     message.style.background = "yellow"
//      message.style.width = "200px"
//       message.style.margin = "0 auto"
//     message.style.height = "200px"
//    message.style.display = "flex"
//     message.style.alignItems = "center"
//     message.style.justifyContent = "center"
//     message.style.borderRadius = "50%"
//   }  else if (input.value >= 10) {
//      message.innerHTML = "10дон чон"
//    message.style.color ="white"
//     message.style.background = "green"
//      message.style.width = "100%"
//     message.style.height = "200px"
//    message.style.display = "flex"
//     message.style.alignItems = "center"
//     message.style.justifyContent = "center"
//     message.style.borderRadius = "50%"

//   }
// }
// btn.addEventListener("click",addtask)


// btn.onclick = function(){
//     let message = input.value.trim()
//    if(5 > message ){
//     text.innerHTML = "5тен кичине"
//     text.style.background = "green"
    // text.style.height = "200px"
    // text.style.display = "flex"
    // text.style.justifyContent = "center"
    // text.style.alignItems = "center"
//     text.style.color = "white"
//    } else if (5==  message) {
//  text.innerHTML = "5ке барабар"
//   text.style.background = "red"
//     text.style.height = "290px"
//     text.style.display = "flex"
//     text.style.justifyContent = "center"
//     text.style.alignItems = "center"
//     text.style.color = "white"
    // text.style.borderRadius = "100%"
//      text.style.margin = "50px"
//    } else {
//     text.innerHTML = "5тен чон"
//   text.style.background = "yellow"
//     text.style.height = "290px"
//     text.style.display = "flex"
//     text.style.justifyContent = "center"
//     text.style.alignItems = "center"
//     text.style.color = "black"
//     text.style.borderRadius = "100%"
//      text.style.margin = "50px"
//    }

// }  