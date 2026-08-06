// JavaScript source code
const API = "http://localhost:3000";


// SIGN UP
async function signup(){

    const username = document.getElementById("username").value;
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    if(!username || !email || !password){
        alert("Please fill in all fields");
        return;
    }


    try {

        const response = await fetch(API + "/api/auth/signup", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                username,
                email,
                password
            })

        });


        const data = await response.json();

        alert(data.message);


        if(data.success){

            window.location.href = "Login.html";

        }


    } catch(error){

        console.log(error);

        alert("Server connection failed");

    }

}



// LOGIN
async function login(){

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;


    try {

        const response = await fetch(API + "/api/auth/login", {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                email,
                password
            })

        });


        const data = await response.json();


        if(data.success){

            localStorage.setItem(
                "token",
                data.token
            );


            alert("Login successful!");

            window.location.href = "profile.html";


        } else {

            alert(data.message);

        }


    } catch(error){

        console.log(error);

        alert("Server connection failed");

    }

}