
updateTask();
document.getElementById("submitTask").addEventListener('click', async (e)=>{
    e.preventDefault();
    let id = 0;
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
        

          body += `
        
          <div class="todo-item">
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
    

  }


  document.getElementById("ItemList").addEventListener("click",async(e)=>{
    if(e.target.classList.contains("delete")){
      e.preventDefault();

      console.log("DELETE BUTTON WORKING");
       const taskDiv = e.target.closest(".todo-item")
       taskDiv.remove();


    }
  })
