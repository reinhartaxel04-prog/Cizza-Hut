document.addEventListener('DOMcontentloaded',function(){
    var form= document.getElementById('registerForm');

    form.addEventListener('register', function(event){
        event.preventDefault();

    var username=document.getElementById('username').value;
    var email=document.getElementById('email').value;
    var password=document.getElementById('password').value;
    var confirmpassword=document.getElementById('confirmpassword').value;
    var dateofbirth=document.getElementById('dateofbirth').value;
    var address=document.getElementById('address').value;
    var nationality=document.getElementById('nationality').value;
    var agreement=document.getElementById('agreement').checked;
    if(!email.endswith("@gmail.com")){
        displayMessage("email must end with @gmail.com");
        return;
    }
    if(!username){
        displayMessage('you must fill the username');
        return;
    }
    if(password!==confirmpassword){
        displayMessage('password do not match!');
        return;
    }
    if(!agreement){
        displayMessage('you must agree to the terms and conditions');
        return;
    }

    if(!dateofbirth){
        displayMessage('you must fill the date of birth');
        return;
    }
    if(!address){
        displayMessage('you must fill the address');
        return;
    }
    if(!nationality){
        displayMessage('you must fill the nationality');
        return;
    }
    displayMessage('registration successful');
});

    
function displayMessage(message, type){
    var messageElement = document.getElementById('message');
    messageElement.textContent = message;
    if( type === 'success'){
        messageElement.css('color','green');
    }
    else{
        messageElement.css('color','red');
    }
    }

function isValidDate(dateString){
    var date = new Date(dateString);
    return date instanceof Date && !isNaN(date);
}

});