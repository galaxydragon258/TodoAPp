const {MongoClient} = require('mongodb');
const url = "mongodb://localhost:27017/"
const client = new MongoClient(url);


let dbIntance

async function runDatabase() {////create connection to the database - reusable code
    if(!dbIntance){
        await client.connect();
        console.log("MongoDb Connnected");
        dbIntance = client.db("todoDatabase");
        
    }
    return dbIntance;

}
async function deleteTask(id) {
    const db = await runDatabase();
    const respone = await db.collection('Task').
    deleteOne({id:id})

    if(!respone.acknowledged){return ("data has not been yet Removed")};
    return("Data has been removed from database");

   
}
async function getDaTA(){
    const db = await runDatabase();
    const response = db.collection('Task').find({}).sort({id:1}).toArray();
    return response;

}

async function postTask(Task,Id) {
    const db = await runDatabase();
    console.log("PostTask Connected to the Database")
    if(Task.length === 0 ||Id === 0){
        return ("Please add value");
    }
    const response = await db.collection('Task').insertOne({
        task:Task,
        id:Id
    })

    if(!response.acknowledged){return("Data didnt pushed")}
    return("Data has been pushed")

}

module.exports = {runDatabase,postTask,deleteTask,getDaTA};


