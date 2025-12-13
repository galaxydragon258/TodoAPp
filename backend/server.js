const express  = require("express");
const app = express();
const cors = require('cors')
app.use(express.json())
app.use(cors());
const loginRouter = require('./Login/route');
const taskRouter = require('./Task/routerTask');



app.get('/',(req,res)=>{
    res.send("server testing")

})

app.use('/login',loginRouter);

app.use('/dashboard',taskRouter);


app.listen(8000,()=>{
    console.log

})


