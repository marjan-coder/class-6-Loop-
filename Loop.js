//Assignment 1: Numbers Sum (for loop)

//1 থেকে 10 পর্যন্ত সব সংখ্যার যোগফল বের করো।



let count = 0;

for (let i = 1; i <= 10; i++) {
    count = count + i;
}
console.log("Sum =", count);




//Assignment 2: Array Print (for...of loop)

//একটি array থাকবে:

let fruits = ["Apple", "Banana", "Mango", "Orange"];
for (let fruit of fruits) {
    console.log(fruit);
}



//Assignment 3: Even Numbers Finder (for loop)

//1 থেকে 20 পর্যন্ত সব Even number print করো।

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}