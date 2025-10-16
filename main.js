const userNumber = +prompt("Raqam kiriting?");

const newTag = document.createElement("h1")
newTag.className = "nevtag"
if(isNaN(userNumber)){
 alert( "iltimos raqam kiriting")
}
else if(userNumber % 2 == 0){
newTag.textContent = `${userNumber} soni juft son`;
document.body.append(newTag)
}else{
 newTag.textContent = `${userNumber} soni toq  son`;
 document.body.append(newTag)
   
}

// console.log(10 % 3);
