
updateTask();
let id = 0
document.getElementById("submitTask").addEventListener('click', async (e)=>{
    e.preventDefault();
    id += 1

    const task =await fetch("http://localhost:8000/dashboard/addTask/",{
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body: JSON.stringify({
                    task:document.getElementById("addTask").value,
                    id: id
                })
    })

    updateTask();

})

async function updateTask(){
     const getTask = await fetch("http://localhost:8000/dashboard/addTask/",{
      method:"GET"
    });

    const response = await getTask.json();

    let body ='';
   
      response.forEach(elements => {
        console.log(elements.id)
        

          body += `
        
          <div class="todo-item" data-id="${elements.id}">
          <form>
            <input type="checkbox" />
          </form>
          <span>${elements.task}</span>
          <form>
            <button class="delete">✕</button>
          </form>
        </div>
          
      `     
      });
      document.getElementById('ItemList').innerHTML =body

      deleteEvent()

  }


  
function deleteEvent(){

  document.getElementById("ItemList").addEventListener("click",async(e)=>{
    if(e.target.classList.contains("delete")){
      e.preventDefault();

     const todoItem = e.target.closest(".todo-item");
      const id = todoItem.dataset.id
      console.log(id);

      todoItem.remove();
 


      const result = await fetch(`http://localhost:8000/dashboard/addTask/${id}`,{
        method: "DELETE",
        headers:{
          "Content-Type":"application/json"
        }

      });

     

      


    }
  })

}