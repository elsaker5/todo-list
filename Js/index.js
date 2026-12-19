const todoForm=document.getElementById('todo-form')
const todoInput=document.getElementById('todo-input')
const emptyState=document.getElementById('empty-state')
const addBtn=document.getElementById('add-btn')
const taskCounter=document.getElementById('task-counter')
const deleteBtn=document.querySelectorAll('.task-delete')
const taskCheck=document.querySelectorAll('.task-check')
const filterData=document.querySelectorAll('.filter')

let inputList=[]
let dataTodo 
let currentFilter='all' 


if(localStorage.getItem('dataStorage')){
inputList=JSON.parse(localStorage.getItem('dataStorage'))
Render()
}



todoForm.addEventListener("submit",function(e){
    e.preventDefault()
let valueInput=todoInput.value
 
if(valueInput){
    inputList.push({text:valueInput,done:false})
Swal.fire({
  title: "Add",
  icon: "success",
  draggable: true
});
}
    Render()
todoInput.value=''
localStorage.setItem("dataStorage",JSON.stringify(inputList))

})

function Render(){
let box=''
        for (let i = 0; i < inputList.length; i++) {
       if(currentFilter==='active' && inputList[i].done){
continue
       }
       if(currentFilter==='completed' && !inputList[i].done){
continue
       }
         box+=`<div id="todo-template">
  <li class="list-group-item d-flex align-items-center gap-2">
    <input onclick="chekData(${i})" class="form-check-input mt-0 task-check" type="checkbox" ${inputList[i].done ? 'checked' : ''}>
    <span class="task-text  ${inputList[i].done?'text-decoration-line-through':''} flex-grow-1">${inputList[i].text}</span>
    <button onclick="deleteData(${i})" class="btn btn-sm btn-outline-danger task-delete" type="button">×</button>
  </li>
</div>
        `
    }
    if(inputList.length===0){
emptyState.classList.remove('d-none')
    }else{
        emptyState.classList.add('d-none')
    }
    document.getElementById('todo-list').innerHTML=box
    taskNum()
}


function deleteData(id){

inputList.splice(id,1)
localStorage.setItem("dataStorage",JSON.stringify(inputList))
Render()
Swal.fire({
  title: "Delete",
  icon: "success",
  draggable: true
});
}



function chekData(id){
inputList[id].done= !inputList[id].done
localStorage.setItem("dataStorage",JSON.stringify(inputList))
Render()
if(inputList[id].done){
    Swal.fire({
  title: "success",
  icon: "success",
  draggable: true
});
}
}


function taskNum(){
    var count =0
    for (let i = 0; i < inputList.length; i++) {
        if(inputList[i].done === false){
            count++
        }
        
        
    }
    taskCounter.innerHTML=count
}


function filterActive(type) {
    currentFilter = type;
    Render();

    for (let i = 0; i < filterData.length; i++) {
        const button = filterData[i];       
        const isSelected = button.dataset.filter === type;
        button.classList.toggle('active', isSelected);
    }
}
