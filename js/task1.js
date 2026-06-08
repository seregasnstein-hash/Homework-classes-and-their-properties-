class Good {
  width = "2px";
  constructor(name, price, color) {
    this.name = name;
    this.price = price;
    this.color = color;
  }
  create() {
    const productElem = document.createElement("div");
    productElem.style.border = `${this.width} solid black`;
    productElem.style.backgroundColor = this.color;
    productElem.style.maxWidth = "300px";
    productElem.style.textAlign = "center";
    productElem.style.fontSize = "24px";
    const p = document.createElement("p");
    p.textContent = `${this.name}: ${this.price}`;
    productElem.append(p);
    document.body.append(productElem);
  }
}

const apple = new Good("Apple", 2500, "red");

const pineapple = new Good("Pineapple", 3500, "green");

apple.create();
pineapple.create();
