// Arrow Function + this Binding
// 📥 Input:
// function Timer() {
//   this.seconds = 0;
//   setInterval(function () {
//     this.seconds++;
//     console.log("Function:", this.seconds);
//   }, 1000);
// }
// 🎯 Task:
// Refactor using arrow function inside setInterval.
// ✅ Expected Output:
// Correct this binding: logs "Arrow: 1", "Arrow: 2", ...
// 💡 Observation:
// Arrow functions inherit `this` from the parent scope.

function Timer() {
      this.seconds = 0;
      setInterval(()=> {
        this.seconds++,
        console.log("Arrow:", this.seconds)
      }, 1000);
    }
    const t = new Timer();
