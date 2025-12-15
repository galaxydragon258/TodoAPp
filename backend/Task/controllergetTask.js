
const {getDaTA} = require('../database/Database');

 const getTask = async(req,res)=>{
    const data = await getDaTA();

    return res.status(200).json(
        data

    )
       

}


module.exports = {getTask}