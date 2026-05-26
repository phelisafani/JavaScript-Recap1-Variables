//write a conditional statement to check if someone's favorite color is red and if it is not mention that they are beng difficult. Make sure to check if their favourite color is black too. 
// Make sure to check if the person has a favourite color.
//Make sure to check if the person's favourite colour is undefined

let person1 = 'white'; //index.html
// () parenthis
if (person1 == 'red'){
  console.log('difficult')
  console.log('Their favourite color is red')
}
else if(person1 = 'red'){
  console.log('You are being difficult');
}else if (person1 == 'black'){
  console.log('Their favourite color if is black');
}else if (person1 == 'undefined'){
  console.log("Haibo this person doesn't have a favourite color");
}else if (person1 == 'red'){
  console.log('You are being difficult');
} else {
  console.log('Their favourite color is + person1')
}

//person1 = 'white' //index.html
switch (person1) { //key //cannot check for range of values - meaning person1 >= 12
  case 'red': 
      console.log('Their favourite color is red');
     break;
    case 'black':
      console.log('Their favourite color is black')
    case 'undefined':
      console.log("Haibo this person doesn't have a favourite color")
  default: //represents else
    console.log('Your color ' + person1);
    break;
}

//person1 = 'white' //index.html
switch (true) { //key //cannot check for range of values - meaning person1 >= 12
  case person1 == 'red' && person1 != undefined ||
  person1 == 'green':
      console.log('Their favourite color is red');
     break;
    case 'black':
      console.log('Their favourite color is black')
    case 'undefined':
      console.log("Haibo this person doesn't have a favourite color")
  default: //represents else
    console.log('Your color ' + person1);
    break;
}

let person1 = 'white' //index.html

console.log(person1=='red'? 'Their colour is red':'it is not red');


let fruits = ['apple',  'strawberry', 'pear']
//start //condition //increment/decrement
for (let m=0;  m< fruits.length ;     m++) {
  console.log(m);
}

//create a for loop that prints out the vegetables in a numbered order
//vegetables: ['lettuce', 'tomato', 'avocado', 'carrot']

let vegetables = ['lettuce', 'tomato', 'avocado', 'carrot'];

//start         //condition             //increment / decrement
for (let i = 0;  i< vegetables.length;   i++){
  console.log((i + 1) + ". " + vegetables[i]);
}
//Check if  there is a carrot or avocado in your list.

if (vegetables(i) == 'carrot' || vegetables(i) == 'avocado'){
  console.log('Yes, there is carrot or avocado in the list')
}

//examples
//let vegetables = ['lettuce', 'tomato', 'avocado', 'carrot'];
for (let k of vegetables){
  console.log(k);
}
