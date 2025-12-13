
let dataBase = []

 const addTask = (req,res)=>{
   const {task,id}  =  req.body;

   if(!task){
    return  res.status(400).json({
        Messaeg:"Unsuccfull"
    })
   }



   dataBase.push({
    task:task,
    id: id
   })


   return res.status(200).send({
        Message:"Success"

   })



}

module.exports = {addTask,dataBase}
