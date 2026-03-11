class Shape {

    constructor(area) {
        this.area = area;
        
    }

    speak(r) {
        console.log("ffdgd")
    }
}

class Circle extends Shape {
    speak(a) {
        console.log(a**2)
    }
    
}




class Restangle extends Shape {
    speak(a,b) {
        console.log(a*b)
    }
    
}


const SSS = new Circle(6);
const MMM = new Restangle(3,2);