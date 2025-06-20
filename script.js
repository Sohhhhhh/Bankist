'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

// Data
const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 450, -400, 3000, -650, -130, 70, 1300],
  interestRate: 1.2, // %
  pin: 1111,
  type: 'premium',
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,
  type: 'standard',
};

const account3 = {
  owner: 'Steven Thomas Williams',
  movements: [200, -200, 340, -300, -20, 50, 400, -460],
  interestRate: 0.7,
  pin: 3333,
  type: 'premium',
};

const account4 = {
  owner: 'Sarah Smith',
  movements: [430, 1000, 700, 50, 90],
  interestRate: 1,
  pin: 4444,
  type: 'basic',
};

const accounts = [account1, account2, account3, account4];

// Elements
const labelWelcome = document.querySelector('.welcome');
const labelDate = document.querySelector('.date');
const labelBalance = document.querySelector('.balance__value');
const labelSumIn = document.querySelector('.summary__value--in');
const labelSumOut = document.querySelector('.summary__value--out');
const labelSumInterest = document.querySelector('.summary__value--interest');
const labelTimer = document.querySelector('.timer');

const containerApp = document.querySelector('.app');
const containerMovements = document.querySelector('.movements');

const btnLogin = document.querySelector('.login__btn');
const btnTransfer = document.querySelector('.form__btn--transfer');
const btnLoan = document.querySelector('.form__btn--loan');
const btnClose = document.querySelector('.form__btn--close');
const btnSort = document.querySelector('.btn--sort');

const inputLoginUsername = document.querySelector('.login__input--user');
const inputLoginPin = document.querySelector('.login__input--pin');
const inputTransferTo = document.querySelector('.form__input--to');
const inputTransferAmount = document.querySelector('.form__input--amount');
const inputLoanAmount = document.querySelector('.form__input--loan-amount');
const inputCloseUsername = document.querySelector('.form__input--user');
const inputClosePin = document.querySelector('.form__input--pin');

/////////////////////////////////////////////////

// displayMovements
const displayMovements = function (movements, sort = false) {
  containerMovements.innerHTML = '';

  const movs = sort ? movements.slice().sort((a, b) => a - b) : movements;

  movs.forEach(function (mov, idx) {
    const type = mov > 0 ? `deposit` : `withdrawal`;
    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}"> ${
      idx + 1
    } ${type}</div>
        <!-- <div class="movements__date">3 days ago</div> -->
        <div class="movements__value">${mov}€</div>
      </div>
      `;
    containerMovements.insertAdjacentHTML('afterbegin', html);
    // we used afterbegin so each new element will be added at the top
  });
};
// displayMovements(account1.movements);

// calcDisplayBalance
const calcDisplayBalance = function (acc) {
  const balance = acc.movements.reduce((acc, curr) => acc + curr, 0);
  acc.balance = balance;
  labelBalance.textContent = `${acc.balance}€`;
};
// calcDisplayBalance(account1.movements);

// calcDisplaySummary
const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${incomes} €`;
  const outcomes = Math.abs(
    acc.movements.filter(mov => mov < 0).reduce((acc, mov) => acc + mov, 0)
  );
  labelSumOut.textContent = `${outcomes} €`;
  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .reduce((acc, mov) => (mov > 1 ? acc + mov : acc), 0);
  labelSumInterest.textContent = `${interest} €`;
};
// calcDisplaySummary(account1.movements);

// computeUsernames
const computeUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
computeUsernames(accounts);

// updateUI
const updateUI = function (acc) {
  calcDisplayBalance(acc);
  calcDisplaySummary(acc);
  displayMovements(acc.movements);
};

// Login
let currentAccount;
btnLogin.addEventListener('click', function (e) {
  e.preventDefault();

  currentAccount = accounts.find(
    acc => inputLoginUsername.value === acc.username
  );
  // console.log(currentAccount);
  // Optional Chaining
  if (currentAccount?.pin === Number(inputLoginPin.value)) {
    updateUI(currentAccount);
    labelWelcome.textContent = `Good Morning, ${
      currentAccount.owner.split(' ')[0]
    }!`;
    containerApp.style.opacity = 100;

    // Clear Input fields
    inputLoginPin.value = inputLoginUsername.value = '';

    // Lose focus in the input fields
    inputLoginPin.blur();
    inputLoginUsername.blur();
  }
});

// Transfer
btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();

  const receiver = accounts.find(acc => inputTransferTo.value === acc.username);
  const amountTransferred = Number(inputTransferAmount.value);
  console.log(receiver, amountTransferred);
  if (
    amountTransferred > 0 &&
    currentAccount.balance >= amountTransferred &&
    receiver?.username !== currentAccount.username
  ) {
    receiver.movements.push(amountTransferred);
    currentAccount.movements.push(-1 * amountTransferred);

    updateUI(currentAccount);
  }

  inputTransferAmount.value = inputTransferTo.value = '';
  inputTransferTo.blur();
  inputTransferAmount.blur();
});

// closeAccount
btnClose.addEventListener('click', function (e) {
  e.preventDefault();
  if (
    inputCloseUsername.value === currentAccount.username &&
    Number(inputClosePin.value) === currentAccount.pin
  ) {
    const accountIndex = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );
    // console.log(accountIndex);
    containerApp.style.opacity = 0;
    accounts.splice(accountIndex, 1);
    console.log(accounts);
  }
  inputClosePin.value = inputCloseUsername.value = '';
});

// requestLoan
btnLoan.addEventListener('click', function (e) {
  e.preventDefault();
  const loanAmount = Number(inputLoanAmount.value);
  if (
    loanAmount > 0 &&
    currentAccount.movements.some(dep => dep >= 0.1 * loanAmount)
  ) {
    currentAccount.movements.push(loanAmount);
    updateUI(currentAccount);
  }
  inputLoanAmount.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount.movements, !sorted);
  sorted = !sorted;
});

// CHALLENGE #1

// const checkDogs = function (dogsJulia, dogsKate) {
//   const dogsJuliaCopy = dogsJulia.slice();
//   dogsJuliaCopy.splice(0, 1);
//   dogsJuliaCopy.splice(-2);
//   console.log(dogsJuliaCopy);
//   const dogsAll = dogsJuliaCopy.concat(dogsKate);
//   console.log(dogsAll);
//   // const dogsAll = dogsJulia.slice().slice(1, -2).concat(dogsKate);
//   dogsAll.forEach(function (age, idx) {
//     const isAdult = age >= 3;
//     isAdult &&
//       console.log(`Dog number ${idx + 1} is an adult, and is ${age} years old`);
//     !isAdult && console.log(`Dog number ${idx + 1} is still a puppy 🐶`);
//   });
// };
// checkDogs([3, 5, 2, 12, 7], [4, 1, 15, 8, 3]);
// checkDogs([9, 16, 6, 8, 3], [10, 5, 6, 1, 4]);

// CHLLENGE #2
// const calcAverageHumanAge = function (ages) {
//   const averageHumanAge = ages
//     .map(dogAge => (dogAge <= 2 ? 2 * dogAge : 16 + dogAge * 4))
//     .filter(age => age >= 18)
//     .reduce((acc, currAge, idx, arr) => acc + currAge / arr.length, 0);
//   return averageHumanAge;
// };
// console.log(calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]));
// console.log(calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]));

// CHALLENGE #3
// const calcAverageHumanAge = ages =>
//   ages
//     .map(dogAge => (dogAge <= 2 ? 2 * dogAge : 16 + dogAge * 4))
//     .filter(age => age >= 18)
//     .reduce((acc, currAge, idx, arr) => acc + currAge / arr.length, 0);
// console.log(calcAverageHumanAge([5, 2, 4, 1, 15, 8, 3]));
// console.log(calcAverageHumanAge([16, 6, 10, 5, 6, 1, 4]));

// CHALLENGE #4

// // TEST DATA:
// const breeds = [
//   {
//     breed: 'German Shepherd',
//     averageWeight: 32,
//     activities: ['fetch', 'swimming'],
//   },
//   {
//     breed: 'Dalmatian',
//     averageWeight: 24,
//     activities: ['running', 'fetch', 'agility'],
//   },
//   {
//     breed: 'Labrador',
//     averageWeight: 28,
//     activities: ['swimming', 'fetch'],
//   },
//   {
//     breed: 'Beagle',
//     averageWeight: 12,
//     activities: ['digging', 'fetch'],
//   },
//   {
//     breed: 'Husky',
//     averageWeight: 26,
//     activities: ['running', 'agility', 'swimming'],
//   },
//   {
//     breed: 'Bulldog',
//     averageWeight: 36,
//     activities: ['sleeping'],
//   },
//   {
//     breed: 'Poodle',
//     averageWeight: 18,
//     activities: ['agility', 'fetch'],
//   },
// ];

// // 1
// const huskyWeight = breeds.find(bd => bd.breed === 'Husky').averageWeight;
// console.log(huskyWeight);

// // 2
// const dogBothActivities = breeds.find(
//   bd => bd.activities.includes('running') && bd.activities.includes('fetch')
// ).breed;
// console.log(dogBothActivities);

// // 3
// const allActivities = breeds.flatMap(breed => breed.activities);
// console.log(allActivities);

// // 4
// const uniqueActivities = [...new Set(allActivities)];
// console.log(uniqueActivities);

// // 5
// const swimmingAdjacent = [
//   ...new Set(
//     breeds
//       .filter(bd => bd.activities.includes('swimming'))
//       .flatMap(bd => bd.activities)
//       .filter(activity => activity !== 'swimming')
//   ),
// ];
// console.log(swimmingAdjacent);

// // 6
// console.log(breeds.every(breed => breed.averageWeight >= 10));

// // 7
// console.log(breeds.some(breed => breed.activities.length >= 3));

// // BONUS
// const heaviestAverageWeight = Math.max(
//   ...breeds
//     .filter(breed => breed.activities.includes('fetch'))
//     .map(breed => breed.averageWeight)
// );
// console.log(heaviestAverageWeight);

// // Challenge #5
// // TEST DATA:
// const dogs = [
//   { weight: 22, curFood: 250, owners: ['Alice', 'Bob'] },
//   { weight: 8, curFood: 200, owners: ['Matilda'] },
//   { weight: 13, curFood: 275, owners: ['Sarah', 'John', 'Leo'] },
//   { weight: 18, curFood: 244, owners: ['Joe'] },
//   { weight: 32, curFood: 340, owners: ['Michael'] },
// ];
// const calcRecommendedFool = function (weight) {
//   return Math.floor(weight ** 0.75 * 28);
// };

// // 1.
// dogs.forEach(dog => (dog.recFood = calcRecommendedFool(dog.weight)));
// console.log(dogs);

// // 2.
// const sarahDog = dogs.find(dog => dog.owners.includes('Sarah'));
// let curSarahPortion = 'okay amount';
// if (sarahDog.curFood > sarahDog.recFood * 0.9) {
//   curSarahPortion = 'too much';
// } else if (sarahDog.curFood < sarahDog.recFood * 1.1) {
//   curSarahPortion = 'too little';
// }
// console.log(curSarahPortion);

// // 3.
// const { ownersTooMuchF, ownersTooLittleF } = Object.groupBy(dogs, dog => {
//   return dog.curFood > dog.recFood ? 'ownersTooMuchF' : 'ownersTooLittleF';
// });
// const ownersTooMuch = ownersTooMuchF.flatMap(dog => dog.owners);
// const ownersTooLittle = ownersTooLittleF.flatMap(dog => dog.owners);
// console.log(ownersTooMuch);
// console.log(ownersTooLittle);

// // 4.
// let littleStr = '',
//   muchStr = '';
// ownersTooMuch.forEach((owner, idx) =>
//   idx !== ownersTooMuch.length - 1
//     ? (muchStr += `${owner} and `)
//     : (muchStr += `${owner}'s dogs eat too Much`)
// );
// ownersTooLittle.forEach((owner, idx) =>
//   idx !== ownersTooLittle.length - 1
//     ? (littleStr += `${owner} and `)
//     : (littleStr += `${owner}'s dogs eat too Little`)
// );
// console.log(littleStr);
// console.log(muchStr);

// // 5.
// console.log(dogs.some(dog => dog.curFood === dog.recFood));

// // 6.
// const checkEatingOkay = dog =>
//   dog.curFood > dog.recFood * 0.9 && dog.curFood < dog.recFood * 1.1;
// console.log(dogs.every(checkEatingOkay));

// // 7.
// const okayDogs = dogs.filter(checkEatingOkay);
// console.log(okayDogs);

// // 8.
// const { exact, tooMuch, tooLittle } = Object.groupBy(dogs, dog => {
//   if (dog.curFood === dog.recFood) return 'exact';
//   else if (dog.curFood > dog.recFood) return 'tooMuch';
//   return 'tooLittle';
// });
// console.log(exact, tooLittle, tooMuch);

// // 9.
// const groupedByOwners = Object.groupBy(
//   dogs,
//   dog => `${dog.owners.length}-owners`
// );
// console.log(groupedByOwners);

// // 10.
// const dogsSorted = dogs.toSorted((a, b) => a.recFood - b.recFood);
// console.log(dogsSorted);

/////////////////////////////////////////////////
// LECTURES

const currencies = new Map([
  ['USD', 'United States dollar'],
  ['EUR', 'Euro'],
  ['GBP', 'Pound sterling'],
]);

const movements = [200, 450, -400, 3000, -650, -130, 70, 1300];

/////////////////////////////////////////////////
// SECTIONS CODES
// for (const [idx, movement] of movements.entries()) {
//   movement > 0
//     ? console.log(`Movement ${idx + 1}. You deposited ${movement}`)
//     : console.log(`Movement ${idx + 1}.You withdrew ${Math.abs(movement)}`);
// }

// movements.forEach(function (movement, idx, array) {
//   movement > 0
//     ? console.log(`Movement ${idx + 1}: You deposited ${movement}`)
//     : console.log(`Movement ${idx + 1}:You withdrew ${Math.abs(movement)}`);
// });

// let arr = ['a', 'b', 'c', 'd', 'e'];

// console.log(arr.slice(2)); // ['c', 'd', 'e']
// console.log(arr.slice(2, 4)); // ['c', 'd']
// console.log(arr.slice(-2)); // ['d', 'e']
// console.log(arr.slice(1, -2)); // ['b', 'c']
// console.log(arr.slice()); // ['a', 'b', 'c', 'd', 'e']

// // console.log(arr.splice(2)); // ['c', 'd', 'e']
// console.log(arr); // ['a', 'b']

// arr.splice(-1);
// console.log(arr);

// const arr2 = ['j', 'i', 'h', 'g', 'f'];
// console.log(arr2.reverse()); // ['f', 'g', 'h', 'i', 'j']
// console.log(arr2); // ['f', 'g', 'h', 'i', 'j']

// const letters = arr.concat(arr2);
// console.log(letters); // ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']
// console.log([...arr, ...arr2]); // ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']

// console.log(letters.join('-')); // a-b-c-d-e-f-g-h-i-j

// const arr = [23, 11, 64];
// console.log(arr[0]); // 23
// console.log(arr.at(0)); // 23

// console.log(arr[arr.length - 1]); //64
// console.log(arr.slice(-1)); // [64]
// console.log(arr.slice(-1)[0]); // 64
// console.log(arr.at(-1)); // 64

// console.log(arr.at(-2)); // 11

// const currenciesUnique = new Set(['USD', 'GBP', 'USD', 'EUR', 'EUR']);

// currencies.forEach(function (value, key, map) {
//   console.log(`${key}: ${value}`);
// });
// /*
// USD: United States dollar
// EUR: Euro
// GBP: Pound sterling
// */

// currenciesUnique.forEach(function (value, key, map) {
//   console.log(`${key}: ${value}`);
// });
// /*
// USD: USD
// GBP: GBP
// EUR: EUR
// */

const euroToUsd = 1.1;
// const movementsUSD = movements.map(function (mov) {
//   return mov * euroToUsd;
// });
// console.log(movementsUSD);
// console.log(movements);

// const movementsUSDfor = [];
// for (const mov of movements) movementsUSDfor.push(mov * euroToUsd);
// console.log(movementsUSDfor);

// const movementsDescription = movements.map((mov, idx, arr) => {
//   return `Movement ${idx + 1}:You ${
//     mov > 0 ? `deposited` : `withdrew`
//   } ${Math.abs(mov)}`;
// });

// console.log(movementsDescription);

// const deposits = movements.filter(function (mov) {
//   return mov > 0;
// });
// console.log(deposits);

// const withdrawals = movements.filter(mov => mov < 0);
// console.log(withdrawals);

// const depositsFor = [];
// for (const mov of movements) {
//   mov > 0 && depositsFor.push(mov);
// }
// console.log(depositsFor);

// const balance = movements.reduce(function (acc, curr, idx, arr) {
//   // console.log(`iteration ${idx}: ${acc}`);
//   return acc + curr;
// }, 0);
// console.log(balance);

// const max = movements.reduce((acc, curr) => (acc > curr ? acc : curr), 0);
// console.log(max);

// const totalDepositsUSD = movements
//   .filter(curr => curr > 0)
//   .map(curr => curr * euroToUsd)
//   .reduce((acc, curr) => acc + curr, 0);
// console.log(totalDepositsUSD);

// const firstWithdrawal = movements.find(mov => mov < 0);
// console.log(firstWithdrawal); // -400

// console.log(accounts); // array of objects
// const ownerAcc = accounts.find(acc => acc.username === 'js');
// console.log(ownerAcc);
// // {owner: 'Jonas Schmedtmann', movements: Array(8), interestRate: 1.2, pin: 1111, username: 'js'}

// let ownerAccFor;
// for (const acc of accounts) {
//   if (acc.username === 'js') {
//     ownerAccFor = acc;
//     break;
//   }
// }
// console.log(ownerAccFor);

// console.log(movements);
// console.log(movements.includes(-130)); // true
// console.log(movements.some(mov => mov === -130));

// const anyDeposit = movements.some(mov => mov > 0);
// console.log(anyDeposit); // true

// const deposit = mov => mov > 0;
// console.log(movements.some(deposit)); // true
// console.log(movements.every(deposit)); // false
// console.log(movements.filter(deposit)); // [200, 450, 3000, 70, 1300]

// const arr = [[1, 2, 3], [4, 5, 6], 7, 8];
// console.log(arr.flat()); // (8) [1, 2, 3, 4, 5, 6, 7, 8]

// const arrDeep = [[[1, 2], 3], [4, [5, 6]], 7, 8];
// console.log(arrDeep.flat()); // [[1, 2], 3, 4, [5, 6], 7, 8]
// console.log(arrDeep.flat(2)); // [1, 2, 3, 4, 5, 6, 7, 8]

// // calculate the overall balance of all movements of all accounts in bankist

// const accountMovements = accounts.map(acc => acc.movements);
// console.log(accountMovements);
// const allMovements = accountMovements.flat();
// console.log(allMovements);
// const overallBalance = allMovements.reduce((acc, mov) => acc + mov, 0);
// console.log(overallBalance); // 17840

// const overallBalance2 = accounts
//   .map(acc => acc.movements)
//   .flat()
//   .reduce((acc, mov) => acc + mov, 0);

// const overallBalance3 = accounts
//   .flatMap(acc => acc.movements)
//   .reduce((acc, mov) => acc + mov, 0);
// console.log(overallBalance3);

// // Strings
// const owners = ['Jonas', 'Zach', 'Adam', 'Martha'];
// console.log(owners.sort()); // ['Adam', 'Jonas', 'Martha', 'Zach']
// console.log(owners); // ['Adam', 'Jonas', 'Martha', 'Zach']

// // Numbers
// console.log(movements); // [200, 450, -400, 3000, -650, -130, 70, 1300]
// // console.log(movements.sort()); // [-130, -400, -650, 1300, 200, 3000, 450, 70]

// /* return < 0 => A , B
//    return > 0 => B , A */
// // Ascending
// movements.sort((a, b) => {
//   return a - b;
// });
// console.log(movements);
// // [-650, -400, -130, 70, 200, 450, 1300, 3000]

// //Descending
// movements.sort((a, b) => {
//   return b - a;
// });
// console.log(movements);
// // [3000, 1300, 450, 200, 70, -130, -400, -650]

// console.log(movements);
// const groupedMovements = Object.groupBy(movements, movement =>
//   movement > 0 ? 'deposits' : 'withdrawals'
// );
// console.log(groupedMovements);

// const groupedByActivity = Object.groupBy(accounts, account => {
//   const movementCount = account.movements.length;
//   if (movementCount >= 8) return 'very active';
//   if (movementCount >= 4) return 'active';
//   if (movementCount >= 1) return 'moderate';
//   return 'inactive';
// });

// console.log(groupedByActivity);

// // const groupByType = Object.groupBy(accounts, account => account.type);
// const groupByType = Object.groupBy(accounts, ({ type }) => type);
// console.log(groupByType);

// console.log(new Array(1, 2, 2, 7));

// const x = new Array(7);
// console.log(x); // [empty × 7]

// x.fill(1); // [1, 1, 1, 1, 1, 1, 1]
// x.fill(1, 3); // [empty × 3, 1, 1, 1, 1]
// x.fill(1, 3, 5); // [empty × 3, 1, 1, empty × 2]
// console.log(x);

// const arr = [1, 2, 3, 4, 5, 6, 7];
// arr.fill(23, 4, 6);
// console.log(arr); // [1, 2, 3, 4, 23, 23, 7]

// const y = Array.from({ length: 7 }, () => 1);
// console.log(y); // [1, 1, 1, 1, 1, 1, 1]

// const z = Array.from({ length: 7 }, (_, idx) => idx + 1);
// console.log(z); // [1, 2, 3, 4, 5, 6, 7]

// const randomDice = Array.from({ length: 100 }, () =>
//   Math.floor(Math.random() * 6 + 1)
// );
// console.log(randomDice);

// labelBalance.addEventListener('click', function () {
//   const movementsFromUI = Array.from(
//     document.querySelectorAll('.movements__value'),
//     el => Number(el.textContent.replace('€', ''))
//   );
//   console.log(movementsFromUI);
// });
// // [1300, 70, -130, -650, 3000, -400, 450, 200]

// console.log(movements);
// const reversedMovsOld = movements.slice().reverse();
// const reversedMovsNew = movements.toReversed();
// console.log(reversedMovsOld);
// console.log(reversedMovsNew);

// // 1.

// const totalDepositd = accounts
//   .flatMap(acc => acc.movements.filter(el => el > 0))
//   .reduce((sum, cur) => sum + cur, 0);
// console.log(totalDepositd);

// // 2.

// let depositsNum1000 = accounts
//   .flatMap(acc => acc.movements)
//   .filter(el => el >= 1000).length;
// console.log(depositsNum1000);
// // or
// let depositsNum1000_ = accounts
//   .flatMap(acc => acc.movements)
//   .reduce((num, cur) => (cur >= 1000 ? num++ : num), 0);
// console.log(depositsNum1000);

// // 3.

// const { deposits, withdrawals } = accounts
//   .flatMap(acc => acc.movements)
//   .reduce(
//     (sums, cur) => {
//       // cur > 0 ? (sums.deposits += cur) : (sums.withdrawals += cur);
//       sums[cur > 0 ? 'deposits' : 'withdrawals'] += cur;
//       return sums;
//     },
//     { deposits: 0, withdrawals: 0 }
//   );
// console.log(deposits, withdrawals);

// // 4.

// const converTitleCase = function (title) {
//   const capitalized = str => str[0].toUpperCase() + str.slice(1);

//   const exceptions = ['a', 'an', 'the', 'but', 'or', 'on', 'in', 'with', 'and'];
//   const titleCase = title
//     .toLowerCase()
//     .split(' ')
//     .map(word => (exceptions.includes(word) ? word : capitalized(word)))
//     .join(' ');
//   // console.log(titleCase);
//   return capitalized(titleCase);
// };
// console.log(converTitleCase('this is a NICE title'));
// console.log(converTitleCase('and here is another title with an ExaMple'));
