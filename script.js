    const mainImage = document.getElementById("mainImage");
    const thumbs = document.querySelectorAll(".thumb");

    thumbs.forEach(img => {
      img.addEventListener("click", function () {
        
        // Katta rasmni o‘zgartirish
        mainImage.src = this.src;

        // Border active qilish
        thumbs.forEach(i => i.classList.remove("border-2"));
        this.classList.add("border-2");
      });
    });




// class Shape {
//     speak() {
//         console.log("Area hisoblanmoqda...");
//     }
// }

// class Circle extends Shape {
//     speak(r) {
//         console.log(Math.PI * r ** 2);
//     }
// }

// class Rectangle extends Shape {
//     speak(a, b) {
//         console.log(a * b);
//     }
// }

// class Rectangl extends Shape {
//     speak(a) {
//         console.log(a ** 2);
//     }
// }

// const circle = new Circle();
// circle.speak(4);   // 50.26...

// const rectangle = new Rectangle();
// rectangle.speak(3, 2); // 6

// const rectangl = new Rectangl();
// rectangl.speak(10)



// 2

// class Student {
//   constructor(id,name) {
//     this.id = id;
//     this.name = name;
//     this.grades = []; //Baholar uchun massiv
//   }
//   getFullInfo() {
//     console.log(`${this.id} idli talabaning ismi ${this.name}`);
    
//   }

//    addGrade(grade) {

//     this.grades.push(grade)

//   }


//   getAverage() {
//     if (this.grades.length === 0) {
//       return 0; // agar baho bulmasa
//     }

//     let sum  = 0;
//     for (let grade of this.grades) {
//       sum += grade
//     }

//     return sum / this.grades.length;
//   }
// }




// const student1 = new Student(234,"Sardor");

// student1.addGrade(5);
// student1.addGrade(4);
// student1.addGrade(3);
// student1.addGrade(4);


// console.log(" ID:", student1.id);
// console.log(" Ismi:", student1.name)
// console.log(" Baholar:", student1.grades)
// console.log(" O'rtacha baho:", student1.getAverage());



const show = document.getElementById("show");
const overlay = document.getElementById("overlay")
const drawer = document.getElementById("drawer")
const openshow = document.getElementById("openshow")


openshow.addEventListener("click", () => {
drawer.style.left = "0"
overlay.classList.remove("hidden")
})

overlay.addEventListener("click", () => {
  drawer.style.left = "-300px";
  overlay.classList.add("hidden")
})