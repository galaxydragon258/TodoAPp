const express = require('express')
const app = express();
const router = express.Router();
const taskController = require('./controllerTask');
const getTaskContoller= require('./controllergetTask');
const getDeleteController = require('./controllerDelete');


    router.post('/addTask',taskController.addTask)
    router.get('/addTask',getTaskContoller.getTask);
    router.delete('/addTask/:id',getDeleteController.deleteItem);
    


module.exports = router;
