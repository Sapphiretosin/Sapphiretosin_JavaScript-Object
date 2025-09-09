/* script.js
   JavaScript for the "Person object" assignment.
   - Creates a person object with properties and methods.
   - Logs initial object and the introduce() string to the console.
   - Handles a form to update the person's properties and re-renders details on the page.
*/

/* --------- Person object definition --------- */
const person = {
  // Basic required properties (replace values with your actual details if you wish)
  name: 'Sapphire Tosin',          // Your name
  age: 20,                         // Your age (number)
  city: 'Lagos',                   // Your city

  // Additional properties for the mini-project
  email: 'sapphire@example.com',   // Email address
  phone: '+2348101099961',         // Phone number
  interests: ['coding', 'music'],  // Interests is an array

  // introduce: returns a short string introducing the person (required)
  introduce: function () {
    return `Hi, I'm ${this.name}, ${this.age} years old from ${this.city}.`;
  },

  // updateProperty: general-purpose method to update properties
  // - prop: property name as string
  // - value: new value (for interests you can pass a comma-separated string or an array)
  updateProperty: function (prop, value) {
    if (prop === 'interests') {
      // Normalize interests: accept array or comma-separated string
      if (Array.isArray(value)) {
        this.interests = value.map(v => String(v).trim()).filter(Boolean);
      } else if (typeof value === 'string') {
        this.interests = value.split(',')
                              .map(s => s.trim())
                              .filter(Boolean);
      } else {
        // if value is not provided or invalid, set empty array
        this.interests = [];
      }
    } else if (prop === 'age') {
      // ensure age stored as a number (NaN -> keep previous)
      const n = Number(value);
      if (!Number.isNaN(n)) this.age = n;
    } else {
      // For any other property, just set it (creates new property if it doesn't exist)
      this[prop] = value;
    }
  },

  // addInterest: adds a single interest if not already present
  addInterest: function (interest) {
    const s = String(interest).trim();
    if (!s) return;
    if (!Array.isArray(this.interests)) this.interests = [];
    if (!this.interests.includes(s)) this.interests.push(s);
  },

  // removeInterest: removes an interest if present
  removeInterest: function (interest) {
    const s = String(interest).trim();
    if (!Array.isArray(this.interests)) return;
    this.interests = this.interests.filter(i => i !== s);
  },

  // displayDetails: returns a nicely formatted multi-line string of current details
  displayDetails: function () {
    return [
      `Name: ${this.name}`,
      `Age: ${this.age}`,
      `City: ${this.city}`,
      `Email: ${this.email || 'N/A'}`,
      `Phone: ${this.phone || 'N/A'}`,
      `Interests: ${Array.isArray(this.interests) ? this.interests.join(', ') : 'N/A'}`,
      `Introduce(): ${this.introduce()}`
    ].join('\n');
  }
};

/* --------- Logging/tests (developer/tester) --------- */
console.log('Initial person object:', person);        // logs the whole object
console.log('introduce():', person.introduce());      // logs the intro string

/* --------- DOM rendering & form handling --------- */
function renderPersonToPage() {
  const el = document.getElementById('details');
  if (!el) return;
  // Use displayDetails() to create a readable text block
  el.textContent = person.displayDetails();
}

/* Wait until DOM is ready, then hook up form behavior */
document.addEventListener('DOMContentLoaded', function () {
  // render initial values
  renderPersonToPage();

  // populate the form inputs with current person values
  document.getElementById('name').value = person.name || '';
  document.getElementById('age').value = person.age || '';
  document.getElementById('city').value = person.city || '';
  document.getElementById('email').value = person.email || '';
  document.getElementById('phone').value = person.phone || '';
  document.getElementById('interests').value = Array.isArray(person.interests) ? person.interests.join(', ') : '';

  const form = document.getElementById('updateForm');
  const messageEl = document.getElementById('message');

  form.addEventListener('submit', function (evt) {
    evt.preventDefault(); // don't submit to server

    // read values from the form
    const newName = document.getElementById('name').value.trim();
    const newAge = document.getElementById('age').value.trim();
    const newCity = document.getElementById('city').value.trim();
    const newEmail = document.getElementById('email').value.trim();
    const newPhone = document.getElementById('phone').value.trim();
    const newInterests = document.getElementById('interests').value.trim();

    // Update using the object's method(s) so logic is centralized
    if (newName) person.updateProperty('name', newName);
    if (newAge) person.updateProperty('age', newAge);
    if (newCity) person.updateProperty('city', newCity);
    person.updateProperty('email', newEmail);
    person.updateProperty('phone', newPhone);
    person.updateProperty('interests', newInterests); // accepts comma-string

    // Re-render and log updated object for verification
    renderPersonToPage();
    console.log('Person after update:', person);
    console.log('introduce() after update:', person.introduce());

    // small UI feedback
    messageEl.textContent = 'Person updated successfully!';
    setTimeout(() => { messageEl.textContent = ''; }, 2000);
  });
});

/* --------- Extra usage examples (run in console if you want) ---------
person.addInterest('photography');
person.removeInterest('music');
person.updateProperty('linkedin', 'https://linkedin.com/in/your-handle'); // demonstrates adding new properties
console.log(person.displayDetails());
----------------------------------------------- */
