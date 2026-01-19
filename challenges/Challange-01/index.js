function greet(firstName, hour) {
    if(hour < 11 && hour >= 5) {
        return `Good morning, ${firstName}!`;
    } else if(hour < 16 && hour >= 12) {
        return `Good afternoon, ${firstName}!`;
    } else if(hour < 21 && hour >= 17){
        return `Good evening, ${firstName}!`;
    }
    else{
        return `Good night, ${firstName}!`;
    }
}

console.log(greet("Phophi", 6));
console.log(greet("Phophi", 4));
console.log(greet("Phophi", 15));
console.log(greet("Phophi", 20));
//Either a function prints OR it returns — not both.

