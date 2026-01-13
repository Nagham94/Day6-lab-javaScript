class Book {
  constructor(title, numOfChapters, author, numOfPages, publisher, numOfCopies) {
    this.title = title;
    this.numOfChapters = numOfChapters;
    this.author = author;
    this.numOfPages = numOfPages;
    this.publisher = publisher;
    this.numOfCopies = numOfCopies;
  }
}

class Box {
  #content = [];

  constructor(height, width, length, material) {
    this.height = height;
    this.width = width;
    this.length = length;
    this.material = material; 
  }

  get numOfBooks() {
    return this.#content.length;
  }


  get volume() {
    return this.height * this.width * this.length;
  }

  addBook(book) {
    if (book instanceof Book) {
      this.#content.push(book);
    } else {
      throw new Error("Only Book objects can be added to the box!");
    }
  }

  deleteBook(identifier) {
    this.#content = this.#content.filter(
      b => b.title !== identifier && b.publisher !== identifier
    );
  }

  toString() {
    return `Box [${this.height}x${this.width}x${this.length}] made of ${this.material}, 
Volume: ${this.volume}, Books stored: ${this.numOfBooks}`;
  }

  valueOf() {
    return this.numOfBooks;
  }
}

const box1 = new Box(10, 20, 30, "Wood");
const box2 = new Box(5, 15, 25, "Plastic");

const book1 = new Book("book1", 10, "Nagham", 200, "pub1", 1);
const book2 = new Book("book2", 12, "Mohamed", 300, "pub2", 2);
const book3 = new Book("book3", 8, "Fathy", 150, "pub3", 1);

box1.addBook(book1);
box1.addBook(book2);
box2.addBook(book3);

console.log(box1.toString()); 
console.log(box2.toString());

console.log("Box1 books:", box1.numOfBooks); 
console.log("Box2 books:", box2.numOfBooks); 
console.log("Total books in both boxes:", box1 + box2); 

box1.deleteBook("book1");
console.log("Box1 after deletion:", box1.numOfBooks); 

console.log("Total books in both boxes:", box1 + box2); 

// box1.#content.push(book1);