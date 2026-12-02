let handleSubmitE1 = document.getElementById("handleSubmit")
let usernameE1 = document.getElementById("username")
let emailE1 = document.getElementById("email")
let phoneE1 = document.getElementById("phone")
let passwordE1 = document.getElementById("password")


usernameE1.addEventListener("focus",function(){
    usernameE1.style.backgroundColor = "yellow"
})

usernameE1.addEventListener("blur",function(){
    usernameE1.style.backgroundColor = "red"
})

emailE1.addEventListener("focus",function(){
    emailE1.style.backgroundColor = "yellow"
})

emailE1.addEventListener("blur",function(){
    emailE1.style.backgroundColor = "red"
})

phoneE1.addEventListener("focus",function(){
    phoneE1.style.backgroundColor = "yellow"
})

phoneE1.addEventListener("blur",function(){
    phoneE1.style.backgroundColor = "red"
})

passwordE1.addEventListener("focus",function(){
    passwordE1.style.backgroundColor = "yellow"
})

passwordE1.addEventListener("blur",function(){
    passwordE1.style.backgroundColor = "red"
})

handleSubmitE1.addEventListener("submit",function(event){

    event.preventDefault()

    if (usernameE1.value === ""){
        alert("username field is required!")
        return;

    }
    else if (usernameE1.value.length <= 4 ){
        alert("miniumn 5 char are required!")
        return;

    }

    if (emailE1.value === ""){
        alert("email is required!")
        return;

    }
    else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailE1.value)){
        alert("Provide valid email address")
        return
    }

    if (phoneE1.value === ""){
        alert("phone number is required")

    }
    else if (!/^[6-9]\d{9}$/.test(phoneE1.value)){
        alert("Pls provide valid phone number")
        return;


    }
    
    if (passwordE1.value === ""){
        alert("Password field is required")
        return;
    }
    else if (passwordE1.value.length <= 7){
        alert("mimimum 8 char are required")
        return

    }

    let user = {
        usernameE1 : usernameE1.value,
        email : emailE1.value,
        passwordE1 : passwordE1.value,
        phoneE1 : phoneE1.value
    }

    localStorage.setItem("user",JSON.stringify(user))
    localStorage.setItem("islogin","true")

    alert("form submitted succsfully!")
    window.location.href = "products.html"
    handleSubmitE1.reset()
})