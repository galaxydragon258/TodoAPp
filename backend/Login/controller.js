

 export const authentecateInfo =  (req,res)=> {
    const {email ,password} = req.body;
    
    const email1 = "mark@gmail.com"
    const passsword2 = 123;

    if(email === email && password === password){  
                console.log("working")
        return res.status(400).json({
            granted:true,
            message:"Granted"

        })
    }

    else{  
        return res.status(400).json({
            granted:false,
            message:`${email},${password}`

        })
    }



 

}

