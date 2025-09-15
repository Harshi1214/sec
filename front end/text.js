function calculateFare(distance) {
    let fare = 0;

    if (distance <= 4) {
        fare = 30;  // Flat price for up to 4 km
    } else if (distance <= 9) {
        fare = 30 + (distance - 4) * 10;
    } else if (distance <= 19) {
        fare = 30 + (5 * 10) + (distance - 9) * 15;
    } else {
        fare = 30 + (5 * 10) + (10 * 15) + (distance - 19) * 20;
    }

    return fare;
}

// Example usage:
let distanceTravelled = 19.5;
console.log("Total fare: ₹" + calculateFare(distanceTravelled));

//5 table using while loop
let j=1;
while(j<=10){
    console.log("5*" + j + "=" + (5*j));
    j++
}

//dom manipulations
// select an element
const myDiv = document.getElementById('myDiv');
//change its text content
myDiv.textContent = 'Hello, DCM Manipulation!';
//add a class
myDiv.classList.add('heghlight');
//create a new paragraph and append it 
const newParagraph = document.createElement('p');
newParagraph.textContent = 'This is a new paragraph';
myDiv.appendChild(newParagraph);
//add an event listener
myDiv.addEventListener('click', () => {
    alert('Div clicked!');
});
