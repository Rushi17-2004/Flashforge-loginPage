let email = document.querySelector(".email");
let pass = document.querySelector(".pass");
let btn = document.querySelector(".btn");

btn.addEventListener("click",function(e){
    let emailData = email.value;
    let passData = pass.value;

    if(emailData ==="" || passData ===""){
        e.preventDefault();
        alert("Please fill in all fields!");
        return;
    }

    
    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!pattern.test(emailData)){
        e.preventDefault();
        alert("Enter valid email");
        return;
    }

   
    let passpattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    
    if(!passpattern.test(passData)){
        e.preventDefault();
        alert("Enter valid password");
    }
});

