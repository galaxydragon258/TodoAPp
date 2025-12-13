

const data = require('./controllerTask')


 const getTask = (req,res)=>{
    console.log("datasend")

    return res.status(200).json(
        data.dataBase

    )
       

        
    

    
}


module.exports = {getTask}