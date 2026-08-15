const todoList =[{
 name: 'make dinner',
 dueDate:'2025/7/30'},{
 name :' wash dishes',
dueDate:'2025/7/30'}];

renderTodoList()

function renderTodoList(){
let todoListHTML='';

todoList.forEach((todoObject,index)=>
{
  
const name = todoObject.name;
const dueDate = todoObject.dueDate;
const html=`<div>${name}</div>
 <div>${dueDate}</div>
<button onclick="
todoList.splice(${index},1);
renderTodoList();
" class="delete-button js-delete-button">
Delete
</button>
`;
todoListHTML+=html;
}
);




document.querySelector('.js-todo-list').innerHTML= todoListHTML;

document.querySelectorAll('.js-delete-button')
.forEach((deleteButton,index)=>{
  deleteButton.addEventListener('click',()=>{
    todoList.splice(index,1);
renderTodoList();
  });
});
}

document.querySelector('.js-add-button').addEventListener('click',()=>{
  addTodo();
})

function addTodo(){
  const inputElement= document.querySelector('.js-name-input');
  const name = inputElement.value;
    
    
  const dateInputElement=document.querySelector('.js-due-date-input');

  const dueDate = dateInputElement.value;
  todoList.push({
    name:name,dueDate:dueDate}
  );
  

  inputElement.value='';
renderTodoList();
}