/*
 - Register patients
 - Display all patients
 - View individual patient details
 - Update patient information
 - Delete patient records
 - Update dashboard statistics
*/

// Application configuration
const clinicConfig = {
    name: "ClinicOps",
    location: "Hyderabad",
    currency: "INR",
    version: "1.0.0"
};

// Application Data
const patients = [];

// Application State
const applicationState = {
    isRunning: true,
    currentPage: "dashboard"
};

let editingPatientId = null;
let selectedPatientId = null;

// DOM Element References
const patientForm = document.getElementById("patient-form");
const patientNameInput = document.getElementById("patient-name");
const patientAgeInput = document.getElementById("patient-age");
const patientGenderInput = document.getElementById("patient-gender");
const patientPhoneInput = document.getElementById("patient-phone");
const patientEmailInput = document.getElementById("patient-email");
const patientAddressInput = document.getElementById("patient-address");
const patientList = document.getElementById("patient-list");
const patientDetailsSection = document.getElementById("patient-details");
const patientDetailsContent = document.getElementById("patient-details-content");
const formHeading = document.getElementById("form-heading");
const submitButton = document.getElementById("submit-button");
const cancelEditButton = document.getElementById("cancel-edit");
const formMessage = document.getElementById("form-message");

// Patient Registration
function registerPatient(name, age, gender, phone, email, address) {
    const patientId = `PAT-${Date.now()}`;

    const newPatient = {
        id: patientId,
        name: name,
        age: Number(age),
        gender: gender,
        phone: phone,
        email: email,
        address: address,
        status: "Active",
        createdAt: new Date().toLocaleDateString()
    };

    patients.push(newPatient);
    return newPatient;
}

// Find patient by ID
function getPatientById(patientId) {
    for (let i = 0; i < patients.length; i++) {
        if (patients[i].id === patientId) {
            return patients[i];
        }
    }

    return null;
}

// Display all patients
function displayPatients() {
    if (patients.length === 0) {
        patientList.innerHTML = `
            <div class="empty-state">
                <h3>No patients registered yet.</h3>
                <p>Register your first patient using the form above.</p>
            </div>
        `;
        return;
    }

    let patientsCards = "";

    for (let i = 0; i < patients.length; i++) {
        const patient = patients[i];

        patientsCards += `
            <article class="patient-card">
                <div class="patient-information">
                    <h3>${escapeHTML(patient.name)}</h3>
                    <p>Patient ID: ${escapeHTML(patient.id)}</p>
                    <p>Age: ${patient.age} | Gender: ${escapeHTML(patient.gender)}</p>
                    <p>Phone: ${escapeHTML(patient.phone)}</p>
                </div>

                <div class="patient-actions">
                    <button
                        class="view-button"
                        data-action="view"
                        data-id="${escapeHTML(patient.id)}"
                    >
                        View
                    </button>
                    <button
                        class="edit-button"
                        data-action="edit"
                        data-id="${escapeHTML(patient.id)}"
                    >
                        Edit
                    </button>
                    <button
                        class="delete-button"
                        data-action="delete"
                        data-id="${escapeHTML(patient.id)}"
                    >
                        Delete
                    </button>
                </div>
            </article>
        `;
    }

    patientList.innerHTML = patientsCards;
    attachPatientButtonEvents();
}

// Display individual patient details
function viewPatient(patientId) {
    const patient = getPatientById(patientId);

    if (patient === null) {
        showMessage("Patient not found.", "error");
        return;
    }

    selectedPatientId = patientId;

    patientDetailsContent.innerHTML = `
        <div class="details-grid">
            <div class="detail-item">
                <span>Patient ID</span>
                <strong>${escapeHTML(patient.id)}</strong>
            </div>
            <div class="detail-item">
                <span>Full Name</span>
                <strong>${escapeHTML(patient.name)}</strong>
            </div>
            <div class="detail-item">
                <span>Age</span>
                <strong>${patient.age}</strong>
            </div>
            <div class="detail-item">
                <span>Gender</span>
                <strong>${escapeHTML(patient.gender)}</strong>
            </div>
            <div class="detail-item">
                <span>Phone Number</span>
                <strong>${escapeHTML(patient.phone)}</strong>
            </div>
            <div class="detail-item">
                <span>Email</span>
                <strong>${escapeHTML(patient.email || "Not provided")}</strong>
            </div>
            <div class="detail-item">
                <span>Address</span>
                <strong>${escapeHTML(patient.address || "Not provided")}</strong>
            </div>
            <div class="detail-item">
                <span>Registration Date</span>
                <strong>${escapeHTML(patient.createdAt)}</strong>
            </div>
            <div class="detail-item">
                <span>Status</span>
                <strong>${escapeHTML(patient.status)}</strong>
            </div>
        </div>
    `;

    patientDetailsSection.classList.remove("hidden");
    patientDetailsSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}

// Edit Patient
function editPatient(patientId) {
    const patient = getPatientById(patientId);

    if (patient === null) {
        showMessage("Patient not found.", "error");
        return;
    }

    editingPatientId = patientId;

    patientNameInput.value = patient.name;
    patientAgeInput.value = patient.age;
    patientGenderInput.value = patient.gender;
    patientPhoneInput.value = patient.phone;
    patientEmailInput.value = patient.email;
    patientAddressInput.value = patient.address;

    formHeading.textContent = "Update Patient Information";
    submitButton.textContent = "Update Patient";
    cancelEditButton.classList.remove("hidden");

    patientForm.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}

// Update Patient
function updatePatient(patientId, updatedData) {
    const patient = getPatientById(patientId);

    if (patient === null) {
        return false;
    }

    patient.name = updatedData.name;
    patient.age = Number(updatedData.age);
    patient.gender = updatedData.gender;
    patient.phone = updatedData.phone;
    patient.email = updatedData.email;
    patient.address = updatedData.address;

    return true;
}

// Delete Patient
function deletePatient(patientId) {
    let patientIndex = -1;

    for (let i = 0; i < patients.length; i++) {
        if (patients[i].id === patientId) {
            patientIndex = i;
            break;
        }
    }

    if (patientIndex === -1) {
        showMessage("Patient not found.", "error");
        return;
    }

    const confirmed = window.confirm(
        "Are you sure you want to delete this patient?"
    );

    if (!confirmed) {
        return;
    }

    patients.splice(patientIndex, 1);

    if (selectedPatientId === patientId) {
        selectedPatientId = null;
        patientDetailsSection.classList.add("hidden");
    }

    if (editingPatientId === patientId) {
        resetPatientForm();
    }

    displayPatients();
    updateDashboardStatistics();
    showMessage("Patient deleted successfully.", "success");
}

// Handle Patient form submission
function handlePatientFormSubmit(event) {
    event.preventDefault();

    if (!patientForm.checkValidity()) {
        patientForm.reportValidity();
        return;
    }

    const patientData = {
        name: patientNameInput.value.trim(),
        age: patientAgeInput.value,
        gender: patientGenderInput.value,
        phone: patientPhoneInput.value.trim(),
        email: patientEmailInput.value.trim(),
        address: patientAddressInput.value.trim()
    };

    if (patientData.name.length < 2) {
        showMessage("Patient name must contain at least 2 characters.", "error");
        return;
    }

    if (editingPatientId !== null) {
        const updated = updatePatient(editingPatientId, patientData);

        if (!updated) {
            showMessage("Unable to update patient.", "error");
            return;
        }

        showMessage("Patient updated successfully.", "success");
    } else {
        registerPatient(
            patientData.name,
            patientData.age,
            patientData.gender,
            patientData.phone,
            patientData.email,
            patientData.address
        );

        showMessage("Patient registered successfully.", "success");
    }

    resetPatientForm();
    displayPatients();
    updateDashboardStatistics();
}

// Reset Patient Form
function resetPatientForm() {
    patientForm.reset();
    editingPatientId = null;
    formHeading.textContent = "Register New Patient";
    submitButton.textContent = "Register Patient";
    cancelEditButton.classList.add("hidden");
}

// Update dashboard statistics
function updateDashboardStatistics() {
    const totalPatients = patients.length;
    let activePatients = 0;
    let newPatients = 0;
    const today = new Date().toLocaleDateString();

    for (let i = 0; i < patients.length; i++) {
        if (patients[i].status === "Active") {
            activePatients++;
        }

        if (patients[i].createdAt === today) {
            newPatients++;
        }
    }

    document.getElementById("total-patients").textContent = totalPatients;
    document.getElementById("active-patients").textContent = activePatients;
    document.getElementById("new-patients").textContent = newPatients;
}

// Attach patient Button Events
function attachPatientButtonEvents() {
    const viewButtons = patientList.querySelectorAll('[data-action="view"]');
    const editButtons = patientList.querySelectorAll('[data-action="edit"]');
    const deleteButtons = patientList.querySelectorAll('[data-action="delete"]');

    for (let i = 0; i < viewButtons.length; i++) {
        viewButtons[i].addEventListener("click", function () {
            const patientId = this.dataset.id;
            viewPatient(patientId);
        });
    }

    for (let i = 0; i < editButtons.length; i++) {
        editButtons[i].addEventListener("click", function () {
            const patientId = this.dataset.id;
            editPatient(patientId);
        });
    }

    for (let i = 0; i < deleteButtons.length; i++) {
        deleteButtons[i].addEventListener("click", function () {
            const patientId = this.dataset.id;
            deletePatient(patientId);
        });
    }
}

// Display Application Messages
function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.className = "form-message";

    if (type === "success") {
        formMessage.classList.add("success-message");
    } else {
        formMessage.classList.add("error-message");
    }
}

// Escape User-Provided HTML
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function (character) {
        const replacements = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };
        return replacements[character];
    });
}

// Application Initialization
function initializeApplication() {
    console.log("Initializing ClinicOps...");
    console.log("Clinic:", clinicConfig.name);
    console.log("Application version:", clinicConfig.version);

    patientForm.addEventListener("submit", handlePatientFormSubmit);

    cancelEditButton.addEventListener("click", function () {
        resetPatientForm();
        showMessage("Editing cancelled.", "success");
    });

    displayPatients();
    updateDashboardStatistics();
    console.log("ClinicOps initialized successfully.");
}

// Start Application
initializeApplication();