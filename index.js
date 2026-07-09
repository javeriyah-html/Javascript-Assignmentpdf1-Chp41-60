////////////////// CHP 38-42 FUNCTIONS, SWITCH STATEMENTS, WHILE.... DO WHILE LOOPS....

/* Q no 1
function power(a, b) {
    return Math.pow(a, b); // ya a ** b bhi use kar sakte ho
}

// Example
console.log(power(2, 3)); // 8
*/

/* Q no 2
function isLeapYear(year) {
    if ((year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0)) {
        return "Leap Year";
    } else {
        return "Not a Leap Year";
    }
}

// Example
console.log(isLeapYear(2020)); // Leap Year
console.log(isLeapYear(2023)); // Not a Leap Year
*/

/* Q no 3
function calculateS(a, b, c) {
    return (a + b + c) / 2;
}

function triangleArea(a, b, c) {
    let s = calculateS(a, b, c);
    return Math.sqrt(s * (s - a) * (s - b) * (s - c));
}

// Example
console.log(triangleArea(3, 4, 5)); // 6
*/

/* Q no 4
function average(m1, m2, m3) {
    return (m1 + m2 + m3) / 3;
}

function percentage(m1, m2, m3) {
    let totalMarks = 300;
    let obtained = m1 + m2 + m3;
    return (obtained / totalMarks) * 100;
}

function mainFunction() {
    let m1 = 80;
    let m2 = 70;
    let m3 = 90;

    let avg = average(m1, m2, m3);
    let per = percentage(m1, m2, m3);

    console.log("Average:", avg);
    console.log("Percentage:", per + "%");
}

// Call main function
mainFunction();
*/

/* Q no 5
function customIndexOf(str, char) {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === char) {
            return i; // index mil gaya
        }
    }
    return -1; // agar character na mile
}

// Example
console.log(customIndexOf("hello", "e")); // 1
console.log(customIndexOf("hello", "z")); // -1
*/

/* Q no 6
function removeVowels(sentence) {
    let result = "";

    for (let i = 0; i < sentence.length; i++) {
        let ch = sentence[i].toLowerCase();

        if (ch !== 'a' && ch !== 'e' && ch !== 'i' && ch !== 'o' && ch !== 'u') {
            result += sentence[i];
        }
    }

    return result;
}

// Example
console.log(removeVowels("Hello World")); // Hll Wrld
*/

/* Q no 7
function countVowelPairs(text) {
    let count = 0;

    for (let i = 0; i < text.length - 1; i++) {
        let pair = text[i].toLowerCase() + text[i + 1].toLowerCase();

        switch (pair) {
            case "aa":
            case "ae":
            case "ai":
            case "ao":
            case "au":
            case "ea":
            case "ee":
            case "ei":
            case "eo":
            case "eu":
            case "ia":
            case "ie":
            case "ii":
            case "io":
            case "iu":
            case "oa":
            case "oe":
            case "oi":
            case "oo":
            case "ou":
            case "ua":
            case "ue":
            case "ui":
            case "uo":
            case "uu":
                count++;
                break;
        }
    }

    return count;
}

// Example
console.log(countVowelPairs("beautiful")); // 3 (ea, au, ui
*/

/* Q no 8
function toMeters(km) {
    return km * 1000;
}

function toFeet(km) {
    return km * 3280.84;
}

function toInches(km) {
    return km * 39370.1;
}

function toCentimeters(km) {
    return km * 100000;
}

// Example
let distance = 5; // km

console.log("Meters:", toMeters(distance));
console.log("Feet:", toFeet(distance));
console.log("Inches:", toInches(distance));
console.log("Centimeters:", toCentimeters(distance));
*/

/* Q no 9
function overtimePay(hoursWorked) {
    let overtimeRate = 12;
    let overtimeHours = 0;

    if (hoursWorked > 40) {
        overtimeHours = hoursWorked - 40;
    }

    return overtimeHours * overtimeRate;
}

// Example
console.log("Overtime Pay:", overtimePay(45)); // 5 * 12 = 60
*/

/* Q no 10
function currencyNotes(amount) {
    let notes100 = Math.floor(amount / 100);
    amount = amount % 100;

    let notes50 = Math.floor(amount / 50);
    amount = amount % 50;

    let notes10 = Math.floor(amount / 10);

    console.log("100 notes:", notes100);
    console.log("50 notes:", notes50);
    console.log("10 notes:", notes10);
}

// Example
currencyNotes(880);
*/

////////////////// CHP 43-48 EVENTS

// Q no 1
// 1. Alert on button click
/*
function showAlert() {
    alert("Button clicked!");
}
*/

// 2. Alert on link click
/*
function showAlert() {
    alert("Link clicked!");
}
*/  

/* Q no 2
function showMsg(mobileName) {
    alert("You clicked on " + mobileName);
}
*/

/* Q no 3
function deleteRow(btn) {
    // btn = clicked button
    var row = btn.parentNode.parentNode;
    row.remove();
}
*/

/* Q no 4
function changeImage(img) {
    img.src = "https://img.freepik.com/premium-photo/cute-girl-cartoon_863013-65406.jpg";
}

function resetImage(img) {
    img.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzk3qs9TyEfqVg5CAs3aVeSIPFHvL2dJPVtw&s";
}
*/

/* Q no 5
 let counter = 0;

   function increase() {
        counter++;
        document.getElementById("count").innerText = counter;
    }

    function decrease() {
        counter--;
        document.getElementById("count").innerText = counter;
    }
*/        

////////////////// CHP 49-52 EVENTS

/* Q no 1
function showData(event) {
            event.preventDefault(); // page reload stop

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let password = document.getElementById("password").value;

            document.getElementById("output").innerHTML =
                "Name: " + name + "<br>" +
                "Email: " + email + "<br>" +
                "Password: " + password;
}
*/

/* Q no 2
function toggleText() {
      let dots = document.getElementById("dots");
      let moreText = document.getElementById("moreText");
      let btn = document.getElementById("btn");

      if (moreText.style.display === "none") {
        moreText.style.display = "inline";
        dots.style.display = "none";
        btn.innerHTML = "Read Less";
      } else {
        moreText.style.display = "none";
        dots.style.display = "inline";
        btn.innerHTML = "Read More";
      }
}
*/

/* Q no 3
let students = [];
let editIndex = null;

document.getElementById("studentForm").addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const grade = document.getElementById("grade").value;

  students.push({ name, age, grade });
  renderTable();

  this.reset();
});

function renderTable() {
  const tbody = document.getElementById("tableBody");
  tbody.innerHTML = "";

  students.forEach((student, index) => {
    tbody.innerHTML += `
      <tr>
        <td>${student.name}</td>
        <td>${student.age}</td>
        <td>${student.grade}</td>
        <td>
          <button onclick="editStudent(${index})">Edit</button>
          <button onclick="deleteStudent(${index})">Delete</button>
        </td>
      </tr>
    `;
  });
}

function deleteStudent(index) {
  students.splice(index, 1);
  renderTable();
}

function editStudent(index) {
  editIndex = index;
  const student = students[index];

  document.getElementById("editName").value = student.name;
  document.getElementById("editAge").value = student.age;
  document.getElementById("editGrade").value = student.grade;

  document.getElementById("editBox").classList.remove("hidden");
}

function saveEdit() {
  students[editIndex].name = document.getElementById("editName").value;
  students[editIndex].age = document.getElementById("editAge").value;
  students[editIndex].grade = document.getElementById("editGrade").value;

  document.getElementById("editBox").classList.add("hidden");
  renderTable();
}

function cancelEdit() {
  document.getElementById("editBox").classList.add("hidden");
}
*/  