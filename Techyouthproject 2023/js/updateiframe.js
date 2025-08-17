// Initialize Firebase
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

const dbRef = firebase.database().ref();

const updatesRef = dbRef.child('updates');
const userListUI = document.getElementById("userList");

updatesRef.on("child_added", snap => {
	let update = snap.val();

	let $li = document.createElement("li");
	$li.innerHTML = update.message;
	
	//let $li = document.createElement("li");
	//$li.innerHTML = update.dateNumber;
	
	$li.setAttribute("child-key", snap.key);
	$li.addEventListener("click", userClicked)
	userListUI.append($li);

});

function userClicked(e) {

	var userID = e.target.getAttribute("child-key");

	const updateRef = dbRef.child('updates/' + userID);
	const userDetailUI = document.getElementById("userDetail");

	userDetailUI.innerHTML = ""

	updateRef.on("child_added", snap => {

		var $p = document.createElement("p");
		$p.innerHTML = snap.key  + " - " +  snap.val()
		userDetailUI.append($p);
	});

}

