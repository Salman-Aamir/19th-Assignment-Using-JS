const users = [];

const countries = ["USA", "Canada", "UK", "India", "Germany", "Pakistan", "Turkey", "Russia", "Ukranian"];

for (let i = 1; i <= 100; i++) {
  users.push({
    age: Math.floor(Math.random() * 50) + 10, 
    fullName: "User ${i}",
    country: countries[Math.floor(Math.random() * countries.length)]
  });
}

console.log(users);


const adults = [];

for (let i = 0; i < users.length; i++) {
  if (users[i].age >= 18) {
    adults.push(users[i]);
  }
}

console.log(adults);
