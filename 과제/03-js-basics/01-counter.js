// 과제 1. createCounter에 decrement, reset 추가하기

function createCounter() {
  let count = 0; // 클로저 덕분에 바깥에서는 접근 못 함

  return {
    increment() {
      count += 1;
      return count;
    },
    decrement() {
      count -= 1;
      return count;
    },
    reset() {
      count = 0;
      return count;
    },
    get() {
      return count;
    },
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.reset()); // 0

// count에 직접 접근할 방법이 없다
console.log(counter.count); // undefined
