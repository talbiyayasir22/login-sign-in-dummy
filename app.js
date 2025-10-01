
let userName = document.getElementById('userName')
let userEmail = document.getElementById('userEmail')
let userPassword = document.getElementById('userPass')

let allUserData = JSON.parse(localStorage.getItem("user"))||[]

// console.log(allUserData);
function createAcc(){
  let useralredy= false  


  for(let i =0 ; i< allUserData.length;i++){

    if(userEmail.value == allUserData[i].email){
        useralredy= true
        break
    }
 }
    
if(useralredy){
    alert("your account is alredy create")
    window.location.href="index.html"
}
else{
    alart("your account is create");



let user ={
name:userName.value,
email:userEmail.value,
password:userPassword.value,

}

allUserData.push(user)

userName.value=""
userEmail.value=""
userPassword.value=""
console.log(allUserData);

localStorage.setItem('user',JSON.stringify(allUserData))

window.location.href= 'index.html'

  }
}

let index

function login(){
    let emailLogin =userEmail.value
    let passwordlogin =userPassword.value
    
let login = false

    for(let i = 0 ; i < allUserData.length; i++){

        console.log(allUserData[i]);
        

        if(emailLogin == allUserData[i].email && passwordlogin== allUserData[i].password){
            console.log("your detail is match");

            index=[i]
            console.log(index);

            

            window.localStorage.setItem('login', true)
            // window.location.href='dashboard.html'
            
        }else{
            console.log("user details is not found");
            
        }

    }



}




function logout(){

window.location.href="index.html"
window.localStorage.removeItem('login')

}

console.log(window.location.pathname);


if ( window.location.pathname == "/dashboard.html"){
console.log("yes");
let status = window.localStorage.getItem("login")

if(!status){

    window.location.href= "/index.html"
    alert("first create your account or login")
}

}
else{
    console.log("no");
    
}

// if(localStorage.getItem('login')){

// window.location.href="/dashboard.html"

// }


let Name = document.getElementById('Name')
let Email = document.getElementById('Email')
let Password = document.getElementById('Pass')


userName.innerHTML+=`${allUserData[6].Name}`
userEmail.innerHTML+=`${allUserData[6].Email}`


// Name.innerHTML=`${allUserData[6].Name}`

console.log(allUserData);


