let list = [];
function fib(number) {
  if (number === 0) {
    return 0;
  }
  if (number === 1) {
    return 1;
  }
  console.log(number);
  return fib(number - 1) + fib(number - 2);
}
