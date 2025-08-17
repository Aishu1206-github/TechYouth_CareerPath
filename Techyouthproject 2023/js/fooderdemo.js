// Initialize Firebase (ADD YOUR OWN DATA)
var config = {
  apiKey: "AIzaSyDTauSunEueiXNF4z1c7mixyefAZwhII4o",
  authDomain: "techyouth-career-search-engine.firebaseapp.com",
  databaseURL: "https://techyouth-career-search-engine-default-rtdb.firebaseio.com",
  projectId: "techyouth-career-search-engine",
  storageBucket: "techyouth-career-search-engine.appspot.com",
  messagingSenderId: "233888186420",
  appId: "1:233888186420:web:282934f4e7691210a8ca61",
  measurementId: "G-G95ZQMJW45"
};
firebase.initializeApp(config);

// Reference messages collection
var emailsRef = firebase.database().ref('emails');

// Listen for form submit
document.getElementById('contactForm').addEventListener('submit', submitForm);

/*function formValidation() {
	
 if (!phoneNumber.value.match(/^[1-9][0-9]{9}$/)) {
    alert("Phone number must be 10 characters long number and first digit can't be 0!");
    phoneNumber.focus();
    return false;
  }
 return true;
}*/

// Submit form
function submitForm(e){
  e.preventDefault();

  // Get values
  //var name = getInputVal('name');
  var email = getInputVal('email');
  var message = getInputVal('message');
 // var phoneNumber = getInputVal('phoneNumber');

  // Save message
  saveMessage( email, message);

  // Show alert
  document.querySelector('.alert').style.display = 'block';

  // Hide alert after 3 seconds
  setTimeout(function(){
    document.querySelector('.alert').style.display = 'none';
  },3000);

  // Clear form
  document.getElementById('contactForm').reset();
}

// Function to get get form values
function getInputVal(id){
  return document.getElementById(id).value;
}

// Save message to firebase
function saveMessage(email, message){
  var newemailRef = emailsRef.push();
  newemailRef.set({
    email:email,
    message:message,
  });
}
