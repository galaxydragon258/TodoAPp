const express = require('express');
const  router = express.Router();
const authentecate = require('./controller')


router.use('/authenticate',authentecate.authentecateInfo);



module.exports  = router;








