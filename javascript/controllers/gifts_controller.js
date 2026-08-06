import { Controller } from "@hotwired/stimulus";

export default class extends Controller {

  static targets = ["list", "name", "price", "ideas", "ideaInput"]

  connect() {
    // console.log(this.listTarget, this.nameTarget.value);
  }

  addItem(event) {
    event.preventDefault();
    // console.log(this.nameTarget.value, this.priceTarget.value);
    const name = this.nameTarget.value;
    const price = this.priceTarget.value;
    const li = `<li class="gift-item" data-action="click->gifts#toggleStrike">${name} - $${price}</li>`;
    // console.log(li);
    this.listTarget.insertAdjacentHTML("beforeend", li);
    event.currentTarget.reset() ; 
  }

  toggleStrike(event) {
    // console.log(event);
    event.currentTarget.classList.toggle("strike"); 
  }

  moveItem(event) {
    const itemDiv = event.currentTarget.parentElement;
    const li = itemDiv.querySelector("li")
    console.log(li);
    this.listTarget.appendChild(li)
    itemDiv.remove(); 
  }

  async searchGifts(event) {
    event.preventDefault();
    // console.log(event.currentTarget);  
    const keyword = this.ideaInputTarget.value;
    const url = `https://fakestoreapi.com/products/category/${keyword}`
    const response = await fetch(url);
    const data = await response.json();
    console.log(data);
    data.forEach((item) => {
      const listItem = `
        <div class="d-flex align-items-center">
          <li>${item.title} - $${item.price}</li>
          <button class="btn btn-info ms-3 text-white" data-action="click->gifts#moveItem">Add</button>
        </div>
      `
      this.ideasTarget.insertAdjacentHTML("beforeend", listItem);
    })  
  }
}


// Add an item to the list

// select elements in the HTML (name and price inputs, list)
// add a data-action to the submit button in HTML
// create the action in stimulus
// get the inputs values
// insert the list items in the list


// querySelector -> data-target in html (data-controller-name-target="target name")

// .addEventListener => data-action="click->controller-name#action"

// Strike an item from the list

// Add the data action to the li
// make a function to toggle the .strike class


// Fetch ideas and display them

// Select elements we need (ul, select input)
// add data action to the form
// get the value of the selected option
// fetch the api: https://fakestoreapi.com/products/category/:jewelery
// display the gifts ideas in the DOM
