const price1 = 10;
const price2 = 20;
const price3 = 30;

const totalPrice = price1 + price2 + price3 * 2;
console.log("Total Price is : ", totalPrice);
const averagePrice = totalPrice / 4;
console.log("Average Price is : ", averagePrice);
const finalPrice = totalPrice * 0.95;
console.log("Final price after discount is : ", finalPrice);
const balance = 50;
const canbuy = balance >= finalPrice;
console.log(
  canbuy
    ? "transaction Done , enjoy your goods"
    : "Sorry! your balance is not enough! your balance : ",
  balance,
);
