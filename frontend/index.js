
document.getElementById("loginButton").addEventListener("click",async (e)=>{
         e.preventDefault();

        const granted = await fetch("http://localhost:8000/login/authenticate",{
            method:"POST",
            headers:{
                "Content-Type":"application/json",

            },
            body:JSON.stringify({
                email:document.getElementById("email").value,
                password:document.getElementById("password").value
            })
        });



        const result =  await granted.json();

        if(result.granted){
            window.location.href="dashboard.html"
        }
        else{
            console.log("error")
        }
        
       



    





    
    
})