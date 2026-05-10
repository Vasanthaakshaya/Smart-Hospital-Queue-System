let queue = [];

async function loadDoctors() {
    const response = await fetch("http://localhost:8080/api/doctors");
    const doctors = await response.json();

    const doctorList = document.getElementById("doctorList");

    doctorList.innerHTML = doctors.map(doc => `
        <div class="doctor-card">
            <div class="avatar">${doc.initials}</div>
            <h3>${doc.name}</h3>
            <p>${doc.specialization}</p>
            <p><b>Status:</b> ${doc.status}</p>
        </div>
    `).join("");
}

document.getElementById("patientForm").addEventListener("submit", async function(e) {
    e.preventDefault();

    const patient = {
        name: document.getElementById("name").value,
        age: document.getElementById("age").value,
        phone: document.getElementById("phone").value,
        symptoms: document.getElementById("symptoms").value,
        emergency: document.getElementById("emergency").checked
    };

    const response = await fetch("http://localhost:8080/api/patients/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(patient)
    });

    const data = await response.json();

    const patientData = {
        token: data.tokenNumber,
        doctor: data.assignedDoctor.name,
        emergency: data.emergency
    };

    if (data.emergency) {
        queue.unshift(patientData);
    } else {
        queue.push(patientData);
    }

    updateQueue();

    document.getElementById("token").innerText = data.tokenNumber;
    document.getElementById("doctor").innerText = data.assignedDoctor.name;
    document.getElementById("specialization").innerText = data.assignedDoctor.specialization;
    document.getElementById("resultBox").style.display = "block";

    alert(
        "Registration Successful!" +
        "\nToken: " + data.tokenNumber +
        "\nDoctor: " + data.assignedDoctor.name +
        "\nSpecialization: " + data.assignedDoctor.specialization
    );

    document.getElementById("patientForm").reset();
});

function updateQueue() {
    const queueList = document.getElementById("queueList");

    queueList.innerHTML = queue.map((q, index) => `
        <div class="queue-item">
            <span>${q.token} ${q.emergency ? "🚨" : ""}</span>
            <span>Position: ${index + 1}</span>
        </div>
    `).join("");
}

function callNextPatient() {
    if (queue.length === 0) {
        alert("No patients in queue");
        return;
    }

    const patient = queue.shift();

    document.getElementById("currentPatient").innerHTML = `
        <b>Now Consulting:</b><br>
        Token: ${patient.token}<br>
        Doctor: ${patient.doctor}
    `;

    updateQueue();
}

loadDoctors();