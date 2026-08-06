const API = "http://localhost:3000";


const token = localStorage.getItem("token");


if(!token){

    window.location.href="Login.html";

}



async function loadProfile(){


    const response = await fetch(
        API + "/api/profile",
        {

        headers:{
            "Authorization":token
        }

    });


    const data = await response.json();



    if(data.success){


        document.getElementById("username").innerText =
        data.user.username;


        document.getElementById("email").innerText =
        data.user.email;


        document.getElementById("bio").innerText =
        data.user.bio;


        document.getElementById("joined").innerText =
        new Date(data.user.created).toDateString();


    }


}



function logout(){

    localStorage.removeItem("token");

    window.location.href="Index.html";

}



loadProfile();