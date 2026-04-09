/*** Dark Mode ***
  
  Purpose:
  - Use this starter code to add a dark mode feature to your website.

  When To Modify:
  - [ ] Project 5 (REQUIRED FEATURE) 
  - [ ] Any time after
***/

// Step 1: Select the theme button
let themeButton = document.getElementById("theme-button");

// Step 2: Write the callback function
const toggleDarkMode = () => {
    // Write your code here
    document.body.classList.toggle("dark-mode");

    // This section will run whenever the button is clicked
}

// Step 3: Register a 'click' event listener for the theme button,
//  and tell it to use toggleDarkMode as its callback function
themeButton.addEventListener("click", toggleDarkMode);

/*** Form Handling [PLACEHOLDER] [ADDED IN UNIT 6] 
    Purpose:
    - When the user submits the RSVP form, the name and state they 
      entered should be added to the list of participants.
***/
// Step 1: Add your query for the submit RSVP button here
let rsvpButton = document.getElementById("rsvp-button");

let count = 5;

const addParticipant = (person) => {

    // event.preventDefault();

    // Step 2: Write your code to manipulate the DOM here
    // const inputName = document.getElementById("rsvp-name").value;
    // const inputEmail = document.getElementById("rsvp-email").value;
    // const inputRole = document.getElementById("rsvp-role").value;

    const newParticipant = document.createElement("p");
    newParticipant.textContent = `🎟️ ${person.name} - ${person.role} will be there!`;

    const rsvpList = document.querySelector(".rsvp-participants");
    rsvpList.appendChild(newParticipant);

    count = count + 1;

    const newCounter = document.getElementById("rsvp-count");
    newCounter.textContent = `⭐ ${count} people have RSVP'd to this event!`;
    
    console.log("RSVP added: ", person);
    
}

// Step 3: Add a click event listener to the submit RSVP button here
// rsvpButton.addEventListener("click", addParticipant);

/*** Form Validation [PLACEHOLDER] [ADDED IN UNIT 7] ***/
/*** Form Validation ***
  
  Purpose:
  - Prevents invalid form submissions from being added to the list of participants.

  When To Modify:
  - [ ] Project 7 (REQUIRED FEATURE)
  - [ ] Project 7 (STRETCH FEATURE)
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Any time between / after
***/

// Step 1: We actually don't need to select the form button again -- 
    // we already did it in the RSVP code above.

// Step 2: Write the callback function
const validateForm = (event) => {

  event.preventDefault();

   let containsErrors = false;

  // Create a person object
  let person = {
    name: document.getElementById("rsvp-name").value,
    email: document.getElementById("rsvp-email").value,
    role: document.getElementById("rsvp-role").value
  };

  let rsvpInputs = document.getElementById("rsvp-form").elements;

  // TODO: Loop through all inputs
  for (let i = 0; i <rsvpInputs.length; i++) {
    let currentInput = rsvpInputs[i];

  // TODO: Inside loop, validate the value of each input
    if (currentInput.value.trim().length < 2) {
        containsErrors = true;
        currentInput.classList.add("error");
        console.log(currentInput.id + " has an error!");
      }
      else {
        currentInput.classList.remove("error");
      }
    }

  // TODO: If no errors, call addParticipant() and clear fields
    let validEmail = document.getElementById("rsvp-email");

    if (!person.email.includes("@")) {
      validEmail.classList.add("error");
      containsErrors = true;
    }
    else {
      validEmail.classList.remove("error");
    }

    if (!containsErrors) {
      addParticipant(person);
      toggleModal(person);

      for (let i = 0; i < rsvpInputs.length; i++) {
        rsvpInputs[i].value = "";
      }
    }
}

// Step 3: Replace the form button's event listener with a new one that calls validateForm()
rsvpButton.addEventListener("click", validateForm);



/*** Animations [PLACEHOLDER] [ADDED IN UNIT 8] ***/
/*** Success Modal [PLACEHOLDER] [ADDED IN UNIT 9] ***/
/*** Modal ***
  
  Purpose:
  - Use this starter code to add a pop-up modal to your website.

  When To Modify:
  - [ ] Project 9 (REQUIRED FEATURE)
  - [ ] Project 9 (STRETCH FEATURE)
  - [ ] Any time after
***/
let rotateFactor = 0;
let modalImage = document.querySelector("#success-modal img");
let intervalId = null;

const toggleModal = (person) => {
  let modal = document.getElementById("success-modal"); // TODO
  let modalContent = document.getElementById("modal-text");
  // TODO: Update modal display to flex
  modal.style.display = "flex";

  // TODO: Update modal text to personalized message
  modalContent.textContent = 
    `✨ Woohoo, ${person.name}! Your RSVP is officially sprinkled with pixie dust!
    We can't wait to welcome you into a world of courage, curiosity, and magical tech adventures. 
    Let's code & conquer together! ✨`;
  // Set modal timeout to 5 seconds
  if (intervalId) {
    clearInterval(intervalId);
    intervalId = null;
  }

  if (enableMotion) {
    intervalId = setInterval(animateImage, 500);
  }

  setTimeout(() => {
    // TODO: Update modal display to none
    modal.style.display = "none";
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }, 5000);
  
};

// TODO: animation variables and animateImage() function


const animateImage = () => {
  if (rotateFactor === 0) {
    rotateFactor = -10;
  }
  else {
    rotateFactor = 0;
  }
  modalImage.style.transform = `rotate(${rotateFactor}deg)`;
};

// Close Modal Button
const closeModalButton = document.getElementById("close-modal");

function closeModal() {
  let modal = document.getElementById("success-modal");
  modal.style.display = "none";
}
closeModalButton.addEventListener("click", closeModal);

// Reduce Motion
let enableMotion = true;

const motionButton = document.getElementById("motion-button");

// reduceMotion.addEventListener("click", reduceMotion);

function toggleMotion() {
  enableMotion = !enableMotion;
  motionButton.textContent = enableMotion ? "Reduce Motion: ON" : "Reduce Motion: OFF";
}

motionButton.addEventListener("click", toggleMotion);