// Everything About Loops!
// for Loop!
// print numbers from 1-22;
for (let i = 1; i < 23; i++) {
  console.log(i);
}
// reversing of for loop;
for (let i = 200; i > 99; i--) {
  console.log(i);
}
// termination of for loop;
let i = 1;
for (i <= 10; i++; ) {
  console.log(i);
}
console.log(i + "terminate or fails");

// ======================================================
// Questions and problems:
// Q1) Sum of n natural numbers and factorial of number;
// Sum of n natural numbers;
let n = Number(prompt("Enter number how much you want to add"));

if (isNaN(n)) {
  console.log("Invalid number");
} else {
  if (n > 0) {
    let sum = 0;
    for (let i = 1; i <= n; i++) {
      sum = sum + i;
    }
    console.log(sum);
  } else {
    console.log("number shoule be postive and more than 0");
  }
}
// =================================================================
// factorial of number;
let pr = prompt("Enter your number for factorial");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      let fact = 1;
      for (let i = 1; i <= n; i++) {
        fact = fact * i;
      }
      console.log(fact);
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}
// ===================================================================
// Q2) Factors of number;
let pr = prompt("Enter your number to find Factors of its");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      for (let i = 1; i <= Math.floor(n / 2); i++) {
        if (n % i === 0) {
          console.log(i);
        }
      }
      console.log(n);
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}

// ===============================================================
// Q3) Check Prime number?
let pr = prompt("Enter your number to check its prime or not");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      console.log(isPrime(n));
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}

//  here we use more less complexity method;
function isPrime(n) {
  if (n <= 1) return false;
  if (n == 2) return true;
  if (n % 2 === 0) return false;
  for (let i = 3; i <= Math.floor(Math.sqrt(n)); i += 2) {
    if (n % i == 0) return false;
  }
  return true;
}

// ============================================================
// While Loop!
let i = 1;
while (i < 23) {
  console.log(i);
  i++;
}
// Questions or Problems;
// Q1) Sum of digits;
let pr = prompt("Enter your digits to add");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      let sum = 0;
      while (n > 0) {
        let rem = n % 10;
        sum = sum + rem;
        n = Math.floor(n / 10);
      }
      console.log(sum);
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}
// ================================================================
// Q2) reverse of numbers;
let pr = prompt("Enter your digits to reverse them");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      let rev = 0;
      while (n > 0) {
        let rem = n % 10;
        rev = rev * 10 + rem;
        n = Math.floor(n / 10);
      }
      console.log(rev);
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}

// ===============================================================
// Q3) Check Strong number;
let pr = prompt("Enter your number to check");

if (pr === null) {
  console.log("Cancelled");
} else {
  let n = Number(pr);

  if (isNaN(n)) {
    console.log("Invalid Number");
  } else {
    if (n > 0) {
      let sum = 0;
      let copy = n;
      while (n > 0) {
        let rem = n % 10;
        let fact = 1;
        for (let i = 1; i <= rem; i++) {
          fact = fact * i;
        }
        sum = sum + fact;
        n = Math.floor(n / 10);
      }
      if (copy === sum) {
        console.log("Strong Number");
      } else {
        console.log("Not a Strong Number");
      }
    } else {
      console.log("number shoule be postive and more than 0");
    }
  }
}
// ====================================================================
// Do-While Loop;
let i = 1;
do {
  console.log("hello");
  i++;
} while (i <= 10);

// Questions or Problem;
// Q1) Repeat hello;
let input;
do {
  console.log("Hello");
  // Prompt the user for input and convert it to a number
  input = Number(prompt("Enter a number (0 to stop):"));
} while (input !== 0);

// ===========================================================
// Q2) Guess the number
let random = Math.floor(Math.random() * 100) + 1;

let guess = -1;

while (guess !== random) {
  guess = Number(prompt("Guess the Number"));

  if (isNaN(guess) || guess < 1 || guess > 100) {
    console.log("number shuold be between 1 to 100");
    continue;
  }
  if (guess > random) {
    console.log("too high, try again!");
  } else if (guess < random) {
    console.log("too low, try again!");
  } else {
    console.log("Congrats! 🎉 and number was: ", guess);
  }
}

// second version of it.....................
let random = Math.floor(Math.random() * 100) + 1;
let guess = -1;

while (guess !== random) {
  let input = prompt("Guess the Number (1-100)");

  // Stop the loop if the user clicks "Cancel"
  if (input === null) {
    alert("Game canceled!");
    break;
  }

  guess = Number(input);

  if (isNaN(guess) || guess < 1 || guess > 100) {
    alert("Number should be between 1 and 100");
    continue;
  }

  if (guess > random) {
    alert("Too high, try again!");
  } else if (guess < random) {
    alert("Too low, try again!");
  } else {
    alert("Congrats! 🎉 The number was: " + guess);
  }
}
// =============================================================
// Q3) Calculator;
let choice;

do {
  let num1 = Number(prompt("Enter first number:"));
  let num2 = Number(prompt("Enter second number:"));
  let operator = prompt("Enter operator (+, -, *, /):");

  if (isNaN(num1) || isNaN(num2)) {
    console.log("Invalid numbers! Try again.");
    choice = prompt("Do you want to try again? (yes / no)");
    continue;
  }

  switch (operator) {
    case "+":
      console.log("Addition: " + (num1 + num2));
      break;
    case "-":
      console.log("Subtraction: " + (num1 - num2));
      break;
    case "*":
      console.log("Multiplication: " + num1 * num2);
      break;
    case "/":
      if (num2 === 0) {
        console.log("Cannot divide by zero!");
      } else {
        console.log("Division: " + num1 / num2);
      }
      break;
    default:
      console.log("Invalid operator!");
  }

  // Stops the loop after showing the result so you can view the console
  break;
} while (choice === "yes");

// ======================================================================
