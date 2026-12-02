let studentClasses = [];
let classes = document.getElementById("classes");

let randomNumbers = [];

function listClasses(){
	classes.innerHTML=studentClasses.toString();
}

function numberClasses(){
	let number = parseInt(prompt("How many classes"));
	return number;
}

function addClassGrade(){

	let number = numberClasses();
	for(let i=0; i<number;i++){
		studentClasses.push(parseInt(prompt("Enter your grades for each class in the same order")));
	}
	listClasses();
}

function overall(){
	if(studentClasses.length<1){
		alert("Type some grades first");
		return;
	}else{
		let overallGrades = studentClasses.reduce((sum, number) => sum + number, 0);
		let average = overallGrades/studentClasses.length;
		let result = document.getElementById("average");

		result.innerHTML = "Your overall average is: " + average.toFixed(2);

	}
	
}

function randomArray(){
	randomNumbers = [];
	buildArray();
	let choice = parseInt(prompt("What is your guess between 1 and 5?"));
	let repetitions = randomNumbers.filter(number => number === choice);

	let result = document.getElementById("guess");
	result.innerHTML = " Your number is " +choice+" and it appears " + repetitions.length + " times," ;
	result.innerHTML += " The numbers were " + randomNumbers.toString() ;

}

function buildArray(){
	let arrayLength= 5;
	for(let i=0;i<arrayLength;i++){
		randomNumbers.push(Math.floor(Math.random() * 5) + 1);
	}
}

///////////////////////////////////////////////////////////////////

