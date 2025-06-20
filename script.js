'use strict';

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// BANKIST APP

/////////////////////////////////////////////////
// Data

// DIFFERENT DATA! Contains movement dates, currency and locale

const account1 = {
  owner: 'Jonas Schmedtmann',
  movements: [200, 455.23, -306.5, 25000, -642.21, -133.9, 79.97, 1300],
  interestRate: 1.2, // %
  pin: 1111,

  movementsDates: [
    '2019-11-18T21:31:17.178Z',
    '2019-12-23T07:42:02.383Z',
    '2020-01-28T09:15:04.904Z',
    '2020-04-01T10:17:24.185Z',
    '2020-05-08T14:11:59.604Z',
    '2020-05-27T17:01:17.194Z',
    '2025-04-14T23:36:17.929Z',
    '2025-04-18T10:51:36.790Z',
  ],
  currency: 'EUR',
  locale: 'pt-PT', // de-DE
};

const account2 = {
  owner: 'Jessica Davis',
  movements: [5000, 3400, -150, -790, -3210, -1000, 8500, -30],
  interestRate: 1.5,
  pin: 2222,

  movementsDates: [
    '2019-11-01T13:15:33.035Z',
    '2019-11-30T09:48:16.867Z',
    '2019-12-25T06:04:23.907Z',
    '2020-01-25T14:18:46.235Z',
    '2020-02-05T16:33:06.386Z',
    '2020-04-10T14:43:26.374Z',
    '2020-06-25T18:49:59.371Z',
    '2020-07-26T12:01:20.894Z',
  ],
  currency: 'USD',
  locale: 'en-US',
};

const accounts = [account1, account2];

/////////////////////////////////////////////////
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
// Functions

const startLogOutTimer = function () {
  const tick = function () {
    const minutes = `${Math.floor(time / 60)}`.padStart(2, 0);
    const seconds = `${Math.floor(time % 60)}`.padStart(2, 0);
    labelTimer.textContent = `${minutes}:${seconds}`;
    if (!time) {
      clearInterval(timer);
      labelWelcome.textContent = 'Log in to get started';
      containerApp.style.opacity = 0;
    }
    time--;
  };
  let time = 300;

  tick();
  const timer = setInterval(tick, 1000);
  return timer;
};

const formatMovementDate = function (date, locale) {
  const calcDaysPassed = (date1, date2) =>
    Math.round(Math.abs(date2 - date1) / (1000 * 60 * 60 * 24));

  const daysPassed = calcDaysPassed(new Date(), date);

  if (daysPassed === 0) return 'Today';
  if (daysPassed === 1) return 'Yesterday';
  if (daysPassed <= 7) return `${daysPassed} days ago`;

  return new Intl.DateTimeFormat(locale).format(date);
};

const formatCur = function (value, locale, curr) {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: curr,
  }).format(value);
};

const displayMovements = function (acc, sort = false) {
  containerMovements.innerHTML = '';

  const combinedMovsDates = acc.movements.map((mov, idx) => ({
    movement: mov,
    date: acc.movementsDates.at(idx),
  }));

  if (sort) combinedMovsDates.sort((a, b) => a.movement - b.movement);

  // const movs = sort
  //   ? acc.movements.slice().sort((a, b) => a - b)
  //   : acc.movements;

  combinedMovsDates.forEach(function (obj, i) {
    const { movement, date } = obj;
    const type = movement > 0 ? 'deposit' : 'withdrawal';
    const now = new Date(date);
    const displayDate = formatMovementDate(now, acc.locale);

    const formattedMov = formatCur(movement, acc.locale, acc.currency);

    const html = `
      <div class="movements__row">
        <div class="movements__type movements__type--${type}">${
      i + 1
    } ${type}</div>
          <div class="movements__date">${displayDate}</div>
        <div class="movements__value">${formattedMov}</div>
      </div>
    `;

    containerMovements.insertAdjacentHTML('afterbegin', html);
  });
};

const calcDisplayBalance = function (acc) {
  acc.balance = acc.movements.reduce((acc, mov) => acc + mov, 0);

  labelBalance.textContent = `${formatCur(
    acc.balance,
    acc.locale,
    acc.currency
  )}`;
};

const calcDisplaySummary = function (acc) {
  const incomes = acc.movements
    .filter(mov => mov > 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumIn.textContent = `${formatCur(incomes, acc.locale, acc.currency)}`;

  const out = acc.movements
    .filter(mov => mov < 0)
    .reduce((acc, mov) => acc + mov, 0);
  labelSumOut.textContent = `${formatCur(
    Math.abs(out),
    acc.locale,
    acc.currency
  )}`;

  const interest = acc.movements
    .filter(mov => mov > 0)
    .map(deposit => (deposit * acc.interestRate) / 100)
    .filter((int, i, arr) => {
      // console.log(arr);
      return int >= 1;
    })
    .reduce((acc, int) => acc + int, 0);
  labelSumInterest.textContent = `${formatCur(
    interest,
    acc.locale,
    acc.currency
  )}`;
};

const createUsernames = function (accs) {
  accs.forEach(function (acc) {
    acc.username = acc.owner
      .toLowerCase()
      .split(' ')
      .map(name => name[0])
      .join('');
  });
};
createUsernames(accounts);

const updateUI = function (acc) {
  // Display movements
  displayMovements(acc);

  // Display balance
  calcDisplayBalance(acc);

  // Display summary
  calcDisplaySummary(acc);
};

///////////////////////////////////////
// Event handlers
let currentAccount, timer;

// // fake auto login
// currentAccount = account1;
// updateUI(currentAccount);
// containerApp.style.opacity = 100;

// labelDate.textContent = `${day}/${month}/${year}, ${hours}:${minutes}`;

btnLogin.addEventListener('click', function (e) {
  // Prevent form from submitting
  e.preventDefault();

  currentAccount = accounts.find(
    acc => acc.username === inputLoginUsername.value
  );
  console.log(currentAccount);

  if (currentAccount?.pin === +inputLoginPin.value) {
    // Display UI and message
    labelWelcome.textContent = `Welcome back, ${
      currentAccount.owner.split(' ')[0]
    }`;
    containerApp.style.opacity = 100;

    // Create current date and time
    const now = new Date();
    const options = {
      hour: 'numeric',
      minute: 'numeric',
      day: 'numeric',
      month: 'long', // numeric => 8, long => August, 2-digit => 08
      year: 'numeric', // 2-digit => 25
      weekday: 'long', // short => Sat, narrow => S
    };
    labelDate.textContent = new Intl.DateTimeFormat(
      currentAccount.locale,
      options
    ).format(now);

    // Clear input fields
    inputLoginUsername.value = inputLoginPin.value = '';
    inputLoginPin.blur();

    // start LogOut Timer
    if (timer) clearInterval(timer);
    timer = startLogOutTimer();

    // Update UI
    updateUI(currentAccount);
  }
});

btnTransfer.addEventListener('click', function (e) {
  e.preventDefault();
  const amount = +inputTransferAmount.value;
  const receiverAcc = accounts.find(
    acc => acc.username === inputTransferTo.value
  );
  inputTransferAmount.value = inputTransferTo.value = '';

  if (
    amount > 0 &&
    receiverAcc &&
    currentAccount.balance >= amount &&
    receiverAcc?.username !== currentAccount.username
  ) {
    // Doing the transfer
    currentAccount.movements.push(-amount);
    receiverAcc.movements.push(amount);

    currentAccount.movementsDates.push(new Date().toISOString());
    receiverAcc.movementsDates.push(new Date().toISOString());

    // Update UI
    updateUI(currentAccount);

    // restart timer
    clearInterval(timer);
    timer = startLogOutTimer();
  }
});

btnLoan.addEventListener('click', function (e) {
  e.preventDefault();

  const amount = Math.floor(inputLoanAmount.value);

  if (amount > 0 && currentAccount.movements.some(mov => mov >= amount * 0.1)) {
    // Add movement
    setTimeout(function () {
      currentAccount.movements.push(amount);

      currentAccount.movementsDates.push(new Date().toISOString());

      // Update UI
      updateUI(currentAccount);
      // restart timer
      clearInterval(timer);
      timer = startLogOutTimer();
    }, 2500);
  }
  inputLoanAmount.value = '';
});

btnClose.addEventListener('click', function (e) {
  e.preventDefault();

  if (
    inputCloseUsername.value === currentAccount.username &&
    +inputClosePin.value === currentAccount.pin
  ) {
    const index = accounts.findIndex(
      acc => acc.username === currentAccount.username
    );
    console.log(index);
    // .indexOf(23)

    // Delete account
    accounts.splice(index, 1);

    // Hide UI
    containerApp.style.opacity = 0;
  }

  inputCloseUsername.value = inputClosePin.value = '';
});

let sorted = false;
btnSort.addEventListener('click', function (e) {
  e.preventDefault();
  displayMovements(currentAccount, !sorted);
  sorted = !sorted;
});

/////////////////////////////////////////////////
/////////////////////////////////////////////////
// LECTURES

// 1.

// console.log(23 === 23.0); // true
// console.log(0.1 + 0.2); // 0.30000000000000004

// // converting a string to number
// console.log(Number('23'));
// console.log(+'23');
// // JS does type coercion, converting all the operands to numbers

// // Parsing a number from a string
// console.log(Number.parseInt('30px')); // 30
// console.log(Number.parseInt('e30')); // NaN

// console.log(Number.parseInt('2.5rem')); // 2
// console.log(Number.parseFloat('2.5rem')); // 2.5

// console.log(Number.isNaN(20)); // false
// console.log(Number.isNaN('20')); // false
// console.log(Number.isNaN(+'20X')); // true
// console.log(Number.isNaN(23 / 0)); // false - Infinity

// console.log(Number.isFinite(20)); // true
// console.log(Number.isFinite('20')); // false
// console.log(Number.isFinite(+'20X')); // false
// console.log(Number.isFinite(23 / 0)); // false

// console.log(Number.isInteger(23)); // true
// console.log(Number.isInteger(23.0)); // true
// console.log(Number.isInteger(23.1)); // false
// console.log(Number.isInteger(23 / 0)); // false

// 2.

// console.log(Math.sqrt(9)); // 3
// console.log(9 ** (1 / 2)); // 3
// console.log(8 ** (1 / 3)); // 2

// console.log(Math.max(5, 8, 12, 23, 2)); // 23
// console.log(Math.max(5, 8, 12, '23', 2)); // 23 - max func. does type coercion
// console.log(Math.max(5, 8, 12, '23px', 2)); // NaN - max func. does not do type parsing

// console.log(Math.min(5, 8, 12, 23, 2)); // 2

// // area of circle
// console.log(Math.PI); // 3.141592653589793
// console.log(Math.PI * Number.parseFloat('10px') ** 2); //314.1592653589793

// // random numbers

// // between 1 and 6
// console.log(Math.trunc(Math.random() * 6) + 1);

// const randomInt = (min, max) =>
//   Math.floor(Math.random() * (max - min + 1)) + min;
// console.log(randomInt(10, 20));
// console.log(randomInt(0, 3));

// // rounding integers
// // all functions do type coercion
// console.log(Math.trunc(23.3)); // 23
// console.log(Math.trunc('23.9')); // 23

// console.log(Math.round(23.3)); // 23
// console.log(Math.round(23.9)); // 24

// console.log(Math.ceil(23.3)); // 24
// console.log(Math.ceil(23.9)); // 24

// console.log(Math.floor(23.3)); // 23
// console.log(Math.floor(23.9)); // 23

// console.log(Math.trunc(-23.3)); // -23
// console.log(Math.floor(-23.3)); // -24

// rounding decimals
// console.log((2.7).toFixed(0)); // 3
// console.log((2.7).toFixed(3)); // 2.700
// console.log((2.345).toFixed(2)); // 2.35 - string
// console.log(+(2.345).toFixed(2)); // 2.35 - number

// 3.

// console.log(5 % 2); // 1

// const isEven = n => n % 2 === 0;
// console.log(isEven(8)); // true
// console.log(isEven(23)); // false

// labelBalance.addEventListener('click', function () {
//   [...document.querySelectorAll('.movements__row')].forEach(function (
//     row,
//     idx
//   ) {
//     if (idx % 2 === 0) row.style.backgroundColor = 'orangered';
//     if (i % 3 === 0) row.style.backgroundColor = 'blue';
//   });
// });

// 4.

// const diameter = 287_460_000_000;
// console.log(diameter); // 287460000000

// console.log(Number('230_000')); // NaN
// console.log(parseInt('230_000')); // 230

// 5.

// console.log(2 ** 53 - 1); // 9007199254740991
// console.log(Number.MAX_SAFE_INTEGER); // 9007199254740991

// console.log(31652135146413216544946); // 3.1652135146413216e+22
// console.log(31652135146413216544946n); // 31652135146413216544946n
// console.log(BigInt(31652135146413216544946)); // 31652135146413216497664n - wrong

// console.log(1000n + 1000n); // 2000n
// console.log(1515113214665115611654n * 1000000n); // 1515113214665115611654000000n

// const huge = 151646521746529621459625n;
// const num = 23;
// // console.log(huge * num); // error
// console.log(huge * BigInt(num)); // 3487870000170181293571375n

// console.log(20n > 15); // true
// console.log(20n === 20); // false
// console.log(20n == 20); // true
// console.log(20n == '20'); // true

// console.log(huge + ' is REALLY big!!!'); // 151646521746529621459625 is REALLY big!!!

// // console.log(Math.sqrt(16n)); // error

// console.log(10n / 3n); // 3n
// console.log(11n / 3n); // 3n
// console.log(10 / 3); //3.3333333333333335

// 6.

// // create a date
// const now = new Date();
// console.log(now);
// // Fri Apr 18 2025 02:15:55 GMT+0200 (Eastern European Standard Time)

// console.log(new Date('Apr 18 2025 02:19:38'));
// // Fri Apr 18 2025 02:19:38 GMT+0200 (Eastern European Standard Time)

// console.log(new Date('December 24, 2015'));
// // Thu Dec 24 2015 00:00:00 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(account1.movementsDates[0]));
// // Mon Nov 18 2019 23:31:17 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(2037, 10, 19, 15, 23, 5));
// // year month day hour minute second =>
// // Thu Nov 19 2037 15:23:05 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(2037, 10, 31));
// // Tue Dec 01 2037 00:00:00 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(2037, 10, 33));
// // Tue Dec 03 2037 00:00:00 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(0));
// // Thu Jan 01 1970 02:00:00 GMT+0200 (Eastern European Standard Time)

// console.log(new Date(3 * 24 * 60 * 60 * 1000));
// // Sun Jan 04 1970 02:00:00 GMT+0200 (Eastern European Standard Time)

// const future = new Date(2037, 10, 19, 15, 23);
// console.log(future.getFullYear()); // 2037
// console.log(future.getMonth()); // 10
// console.log(future.getDate()); // 19
// console.log(future.getDay()); // 4 - Thursday
// console.log(future.getHours()); // 15
// console.log(future.getMinutes()); // 23
// console.log(future.getSeconds()); // 0
// console.log(future.toISOString()); // 2037-11-19T13:23:00.000Z
// console.log(future.getTime()); // 2142249780000

// console.log(Date.now()); // now time stamp

// future.setFullYear(2040);
// console.log(future);
// // Mon Nov 19 2040 15:23:00 GMT+0200 (Eastern European Standard Time)

// // 9.

// const future = new Date(2037, 10, 19, 15, 23);
// console.log(Number(future)); // 2142249780000

// const calcDaysPassed = (date1, date2) =>
//   Math.abs(date2 - date1) / (1000 * 60 * 60 * 24);

// const days1 = calcDaysPassed(new Date(2037, 3, 14), new Date(2037, 3, 24));
// console.log(days1); // 10

// 10.
// const options = {
//   style: 'unit',
//   unit: 'mile-per-hour',
//   useGrouping: false,
// };
// const num = 3846842.21;
// console.log('US: ', new Intl.NumberFormat('en-US', options).format(num));
// // US:  3,846,842.21 mph
// console.log('Germany: ', new Intl.NumberFormat('de-DE', options).format(num));
// // Germany:  3.846.842,21 mi/h
// console.log('Syria: ', new Intl.NumberFormat('ar-SY', options).format(num));
// // Syria:  ٣٬٨٤٦٬٨٤٢٫٢١ ميل/س
