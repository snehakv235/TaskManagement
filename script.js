let main=document.querySelector('.to-dolist');//last one where we add item dynamically
let inbox=document.querySelector('.input-box');//input box
let sub=document.querySelector('.submit');//button
let view=document.querySelector(".view");
let returned=document.querySelector(".return");


sub.addEventListener("click",addTodo);
function addTodo(event){
    
    if(inbox.value==""){
        showToast("task not added");
        view.style.display="none";
    }else{
        showToast("task added successfully");
        view.style.display="block";
    }
event.preventDefault();//usually when the button click it send info to server we use this when we dont want to send it to server    
// console.log(inbox.value);just written to check if its working or not
let todoDiv=document.createElement('div');//creating tag inside html still not inserted just created in js
todoDiv.classList.add('todo-container');//this can be later used in css


let todoItem=document.createElement('li');//creating tag inside html still not inserted just created in js
todoItem.classList.add('todo-item');
todoItem.innerText=inbox.value; //in innertext we can just add string
todoDiv.appendChild(todoItem)

let delbtn=document.createElement('button');//creating tag inside html still not inserted just created in js
delbtn.classList.add('deleteButton');
 delbtn.innerHTML='<i class="fa-solid fa-trash"></i>';
// delbtn.classList.remove
todoDiv.appendChild(delbtn);
delbtn.addEventListener("click",()=>{
    delbtn.parentElement.remove();//any task related to do this should be done here
    // delbtn.title="click to delete";
    showToast("item deleted successfully");
})

let combtn=document.createElement('button');//creating tag inside html still not inserted just created in js
combtn.classList.add('completeButton');
combtn.innerHTML='<i class="fa-regular fa-circle-check"></i>'
combtn.style.backgroundColor="black";
todoDiv.appendChild(combtn)//adding each element to the todo div so togethrt we can add it to todo list//no need to add quotes
combtn.addEventListener("click",()=>{
combtn.style.backgroundColor="green";
combtn.innerHTML='<i class="fa-regular fa-circle-check"></i>';

showToast("task completed");

combtn.addEventListener("dbclick",()=>{
    combtn.style.backgroundColor="black";
    
showToast("task not completed");
})
})
    

combtn.title="click to complete";

delbtn.title="click to delete";


main.appendChild(todoDiv);
inbox.value=" "//it make sure after adding somethin the input box is clear
inbox.focus();

}

view.title="click to view task";

view.addEventListener("click",()=>{
  
    document.querySelector(".container").style.display="none";
    document.querySelector(".todo-container").style.display="block";
    main.style.display="block";
    document.querySelector(".return").style.display="block";
});
returned.addEventListener("click",()=>{
    document.querySelector(".container").style.display="block";
    document.querySelector(".todo-container").style.display="none";
    document.querySelector(".return").style.display="none";
    returned.title="tap here to return";
    
})
function showToast(message){
    const toast=document.getElementById("toast");
    toast.textContent=message;
    toast.classList.add("show");

    setTimeout(()=>{
        toast.classList.remove("show")
    },3000)
}

