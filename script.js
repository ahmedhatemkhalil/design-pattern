// Base Class
class Teacher {
    constructor(name) {
      this.name = name;
    }
  
    getInfo() {
      return `Name: ${this.name}`;
    }
  }
  
  // Decorators
  function addSalary(teacher, salary) {
    teacher.salary = salary;
  }
  
  function addNationality(teacher, nationality) {
    teacher.nationality = nationality;
  }
  
  function addStreet(teacher, street) {
    teacher.street = street;
  }
  
  // Usage
  const teacher1 = new Teacher("Ahmed");
  
  addSalary(teacher1, 5000);
  addNationality(teacher1, "Egyptian");
  addStreet(teacher1, "Nasr City");
  
  console.log(teacher1);
  class CountryService {
    getCountries() {
      console.log("Fetching from API...");
      return ["Egypt", "USA", "Germany"];
    }
  }
  
  class CountryProxy {
    constructor() {
      this.service = new CountryService();
      this.cache = null;
    }
  
    getCountries() {
      if (!this.cache) {
        this.cache = this.service.getCountries();
      } else {
        console.log("Returning from cache...");
      }
      return this.cache;
    }
  }
  
  // Usage
  const proxy = new CountryProxy();
  console.log(proxy.getCountries());
  console.log(proxy.getCountries());

  // Implementation
class TV {
    increaseVolume() { console.log("TV volume up"); }
    decreaseVolume() { console.log("TV volume down"); }
    mute() { console.log("TV muted"); }
  }
  
  class Speaker {
    increaseVolume() { console.log("Speaker volume up"); }
    decreaseVolume() { console.log("Speaker volume down"); }
  }
  
  // Bridge
  class RemoteControl {
    constructor(device) {
      this.device = device;
    }
  
    volumeUp() {
      this.device.increaseVolume();
    }
  
    volumeDown() {
      this.device.decreaseVolume();
    }
  }
  
  class AdvancedRemote extends RemoteControl {
    mute() {
      if (this.device.mute) {
        this.device.mute();
      } else {
        console.log("Mute not supported");
      }
    }
  }
  
  // Usage
  const tvRemote = new AdvancedRemote(new TV());
  tvRemote.volumeUp();
  tvRemote.mute();
  
  const speakerRemote = new AdvancedRemote(new Speaker());
  speakerRemote.volumeDown();
  speakerRemote.mute();

  // Component
class Book {
    constructor(name, pages) {
      this.name = name;
      this.pages = pages;
    }
  
    getPages() {
      return this.pages;
    }
  
    show() {
      console.log(`Book: ${this.name} - ${this.pages} pages`);
    }
  }
  
  // Composite
  class Box {
    constructor(name) {
      this.name = name;
      this.items = [];
    }
  
    add(item) {
      this.items.push(item);
    }
  
    getPages() {
      return this.items.reduce((total, item) => total + item.getPages(), 0);
    }
  
    show() {
      console.log(`Box: ${this.name}`);
      this.items.forEach(item => item.show());
    }
  }
  
  // Usage
  const book1 = new Book("JS", 200);
  const book2 = new Book("React", 150);
  
  const box = new Box("My Box");
  box.add(book1);
  box.add(book2);
  
  box.show();
  console.log("Total Pages:", box.getPages());

  class Inventory {
    checkStock(product) {
      console.log("Checking stock...");
      return true;
    }
  }
  
  class Payment {
    pay(amount) {
      console.log("Payment done:", amount);
    }
  }
  
  class Shipping {
    ship(product) {
      console.log("Shipping product:", product);
    }
  }
  
  // Facade
  class StoreFacade {
    constructor() {
      this.inventory = new Inventory();
      this.payment = new Payment();
      this.shipping = new Shipping();
    }
  
    buy(product, amount) {
      if (this.inventory.checkStock(product)) {
        this.payment.pay(amount);
        this.shipping.ship(product);
        console.log("Order completed ✅");
      }
    }
  }
  
  // Usage
  const store = new StoreFacade();
  store.buy("Laptop", 1000);

  // States
class InProgressState {
    handle() {
      console.log("Task is in progress...");
    }
  }
  
  class ReadyForReviewState {
    handle() {
      console.log("Task is ready for review.");
    }
  }
  
  class DoneState {
    handle() {
      console.log("Task is completed ✅");
    }
  }
  
  // Context
  class Task {
    setState(state) {
      this.state = state;
    }
  
    applyState() {
      this.state.handle();
    }
  }
  
  // Usage
  const task = new Task();
  
  task.setState(new InProgressState());
  task.applyState();
  
  task.setState(new ReadyForReviewState());
  task.applyState();
  
  task.setState(new DoneState());
  task.applyState();