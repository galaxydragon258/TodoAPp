const express = require('express')
const app = express();
const router = express.Router();
const taskController = require('./controllerTask');
const getTaskContoller= require('./controllergetTask');


router.use('/',(req,res,next)=>{
    
    next()

})


    router.post('/addTask',taskController.addTask)
    router.get('/addTask',getTaskContoller.getTask);
    router.delete('/addTask')


module.exports = router;
