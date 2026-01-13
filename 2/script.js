// parent
class Shape {
  static count = 0;
  constructor() {
    Shape.count++;
  }
  static getCount() {
    return Shape.count;
  }
}

// Rectangle
class Rectangle extends Shape {
  static created = false; 
  constructor(width, height) {
    if (Rectangle.created) {
      throw new Error("Only one Rectangle can be created!");
    }
    super();
    this.width = width;
    this.height = height;
    Rectangle.created = true;
  }

  area() {
    return this.width * this.height;
  }
  perimeter() {
    return 2 * (this.width + this.height);
  }
  toString() {
    return `Rectangle → Area: ${this.area()}, Perimeter: ${this.perimeter()}`;
  }
}

// Square
class Square extends Shape {
  static created = false;

  constructor(side) {
    if (Square.created) {
      throw new Error("Only one Square can be created!");
    }
    super();
    this.side = side;
    Square.created = true;
  }

  area() {
    return this.side * this.side;
  }
  perimeter() {
    return 4 * this.side;
  }
  toString() {
    return `Square → Area: ${this.area()}, Perimeter: ${this.perimeter()}`;
  }
}

// Circle
class Circle extends Shape {
  constructor(radius) {
    super();
    this.radius = radius;
  }
  area() {
    return Math.PI * this.radius * this.radius;
  }
  perimeter() {
    return 2 * Math.PI * this.radius;
  }
  toString() {
    return `Circle → Area: ${this.area().toFixed(2)}, Perimeter: ${this.perimeter().toFixed(2)}`;
  }
}

const rect1 = new Rectangle(10, 5);
console.log(rect1.toString());

const sq1 = new Square(4);
console.log(sq1.toString());

const circ1 = new Circle(3);
console.log(circ1.toString());

console.log("Total shapes created:", Shape.getCount());

// const rect2 = new Rectangle(2, 2); 
// const sq2 = new Square(5);        