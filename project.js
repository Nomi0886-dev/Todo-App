let inp = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let para = document.querySelector("h4");
let alrt = document.querySelector(".alert");
let message = document.querySelector(".message")

inp.addEventListener("keydown", function (event) {
    if(event.key == "Enter"){
        addTask();
    }
})
btn.addEventListener( "click", addTask)

    function addTask() {
   message.style.left = "-45%";
if (inp.value.length == "0"){
    alrt.style.left = "0%"

    
    
} else{
    let item = document.createElement("li");
    item.innerText = inp.value;

    para.style.display = "none";
    alrt.style.left = "-45%";
    
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("delete")
    
    item.appendChild(delBtn);
    ul.appendChild(item);
    
    inp.value = "";
 }
};

ul.addEventListener("click", function (event) {
    if(event.target.nodeName == "BUTTON"){
        let listItem = event.target.parentElement;
        listItem.remove();
        message.style.left = "0%";
        alrt.style.left = "-45%";
    } 
})



