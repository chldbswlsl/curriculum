// 과제 4. 일반 함수와 화살표 함수의 this 비교
'use strict';

const obj = {
  name: 'A',
  regular() {
    console.log('일반 함수의 this:', this && this.name);
  },
};

// 같은 함수인데 호출 방식에 따라 this가 달라진다
obj.regular(); // 'A' (obj가 호출했으니까)

const fn = obj.regular;
fn(); // undefined (호출 주체가 없음)

// 콜백으로 넘길 때 this가 사라지는 문제
const timer1 = {
  seconds: 0,
  start() {
    setTimeout(function () {
      // 일반 함수: setTimeout이 그냥 호출해서 this가 timer1이 아님
      console.log('일반 함수 콜백:', this && this.seconds); // undefined
    }, 100);
  },
};

const timer2 = {
  seconds: 0,
  start() {
    setTimeout(() => {
      // 화살표 함수: 자기 this가 없어서 start()의 this(timer2)를 그대로 씀
      this.seconds += 1;
      console.log('화살표 함수 콜백:', this.seconds); // 1
    }, 100);
  },
};

timer1.start();
timer2.start();
