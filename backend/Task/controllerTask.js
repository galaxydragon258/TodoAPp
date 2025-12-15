const {postTask} = require("../database/Database")

 const addTask = async(req,res)=>{

   const {task,id}  =  req.body;
   
   

   if(!task){
    return  res.status(400).json({
        Messaeg:"Unsuccfull"
    })
   }
   const respone = await postTask(task,id)
   

   

   return res.status(200).send({
        Message:"Success",
        hehe:respone

   })



}

module.exports = {addTask}
