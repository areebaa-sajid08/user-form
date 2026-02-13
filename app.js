function userForm() {

    var fname = document.getElementById("fname").value;
    var lname = document.getElementById("lname").value;
    var email = document.getElementById("email").value;
    var dob = document.getElementById("dob").value;
    var phone = document.getElementById("phone").value;
    var address = document.getElementById("address").value;
    var country = document.getElementById("country").value;
    var bio = document.getElementById("bio").value;
    var terms = document.getElementById("terms").checked;

    if(fname=="" || lname=="" || email=="" || dob=="" || phone=="" || address=="" || country=="" || bio=="" || terms==false){
        alert("Please fill all fields first!");
    }
    else{
        alert("Congratulations! Form Submitted");
    }
}

function previewCard() {

    var fname = document.getElementById("fname").value;
    var lname = document.getElementById("lname").value;
    var email = document.getElementById("email").value;
    var dob = document.getElementById("dob").value;

    if(fname=="" || lname=="" || email=="" || dob==""){
        alert("Please fill the form to preview ID Card!");
    }
    else{
        document.querySelector(".form-container").style.display = "none";
        document.getElementById("idCard").style.display = "block";
        document.getElementById("cardFname").innerHTML = fname;
        document.getElementById("cardLname").innerHTML = lname;
        document.getElementById("cardEmail").innerHTML = email;
        document.getElementById("cardDob").innerHTML = dob;
    }
}