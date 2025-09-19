//your JS code here. If required.
let userName=document.getElementById("username");
let password=document.getElementById("password");
let checkbox=document.getElementById("checkbox");
let submit=document.getElementById("submit");


window.onload=function(){
	const savedUser=localStorage.getItem("username");
	const savedPass=localStorage.getItem("password");

	if(savedUser  && savedPass){
		userName.value=savedUser;
		password.value=savedPass;
		checkbox.checked=true;
	}
}

document.getElementById("loginForm").addEventListener("submit",(e)=>{
	e.preventDefault();

	const userInput=userName.value.trim();
	const userPassword=password.value.trim();


	if(!userInput || !userPassword){
		alert("Please enter both userName and password.");
		return;
	}
		alert("Logged in as "+userInput);

		if(checkbox.checked){
			localStorage.setItem("username",userInput);
			localStorage.setItem("password", userPassword);
		}else{
			localStorage.removeItem("username");
			localStorage.removeItem("password");
		
	}
	
})

