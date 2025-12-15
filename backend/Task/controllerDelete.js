const {deleteTask} = require('../database/Database');
const deleteItem = async(req,res)=>{ 
    const ID =  Number(req.params.id)

    const response = await deleteTask(ID);
    console.log(response);

    return res.status(200).json({
        message:response,
        granted:true
    })


}

module.exports = {deleteItem};