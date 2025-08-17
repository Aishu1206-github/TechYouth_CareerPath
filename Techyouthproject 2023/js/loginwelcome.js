firebase.auth().onAuthStateChanged((user)=>{
    if(!user){
        location.replace("slidemenubar.html")
    }else{
        document.getElementById("user").innerHTML = "Hello, "+user.email
    }
})


function logout(){
    firebase.auth().signOut()
}