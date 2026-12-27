let vehicles = [];
let drivers = [];
let maintenance = [];
let fuel = [];
let assignments = [];

function showPage(pageId) {
    let pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.style.display = "none";
    });

    document.getElementById(pageId).style.display = "block";
}

function addVehicle() {
    let name = document.getElementById("vehicleName").value;
    let model = document.getElementById("vehicleModel").value;
    let number = document.getElementById("vehicleNumber").value;
    let year = document.getElementById("vehicleYear").value;

    if (!name || !model || !number || !year) {
        alert("Please fill all vehicle details");
        return;
    }

    vehicles.push({name, model, number, year});

    document.getElementById("vehicleTable").innerHTML +=
        `<tr>
            <td>${name}</td>
            <td>${model}</td>
            <td>${number}</td>
            <td>${year}</td>
            <td><button onclick="deleteRecord(this,'vehicles')">Delete</button></td>
        </tr>`;

    document.getElementById("totalVehicles").innerText = vehicles.length;
    document.getElementById("reportVehicles").innerText = vehicles.length;

    document.getElementById("vehicleName").value = "";
    document.getElementById("vehicleModel").value = "";
    document.getElementById("vehicleNumber").value = "";
    document.getElementById("vehicleYear").value = "";
}

function addDriver() {
    let name = document.getElementById("driverName").value;
    let phone = document.getElementById("driverPhone").value;
    let license = document.getElementById("driverLicense").value;

    if (!name || !phone || !license) {
        alert("Please fill all driver details");
        return;
    }

    drivers.push({name, phone, license});

    document.getElementById("driverTable").innerHTML +=
        `<tr>
            <td>${name}</td>
            <td>${phone}</td>
            <td>${license}</td>
            <td><button onclick="deleteRecord(this,'drivers')">Delete</button></td>
        </tr>`;

    document.getElementById("totalDrivers").innerText = drivers.length;
    document.getElementById("reportDrivers").innerText = drivers.length;

    document.getElementById("driverName").value = "";
    document.getElementById("driverPhone").value = "";
    document.getElementById("driverLicense").value = "";
}

function addMaintenance() {
    let vehicle = document.getElementById("serviceVehicle").value;
    let type = document.getElementById("serviceType").value;
    let date = document.getElementById("serviceDate").value;

    if (!vehicle || !type || !date) {
        alert("Please fill all maintenance details");
        return;
    }

    maintenance.push({vehicle, type, date});

    document.getElementById("maintenanceTable").innerHTML +=
        `<tr>
            <td>${vehicle}</td>
            <td>${type}</td>
            <td>${date}</td>
            <td><button onclick="deleteRecord(this,'maintenance')">Delete</button></td>
        </tr>`;

    document.getElementById("totalMaintenance").innerText = maintenance.length;

    document.getElementById("serviceVehicle").value = "";
    document.getElementById("serviceType").value = "";
    document.getElementById("serviceDate").value = "";
}

function addFuel() {
    let vehicle = document.getElementById("fuelVehicle").value;
    let litres = document.getElementById("fuelLitres").value;
    let cost = document.getElementById("fuelCost").value;

    if (!vehicle || !litres || !cost) {
        alert("Please fill all fuel details");
        return;
    }

    fuel.push({vehicle, litres, cost});

    document.getElementById("fuelTable").innerHTML +=
        `<tr>
            <td>${vehicle}</td>
            <td>${litres}</td>
            <td>₹${cost}</td>
            <td><button onclick="deleteRecord(this,'fuel')">Delete</button></td>
        </tr>`;

    document.getElementById("totalFuel").innerText = fuel.length;

    document.getElementById("fuelVehicle").value = "";
    document.getElementById("fuelLitres").value = "";
    document.getElementById("fuelCost").value = "";
}

function addAssignment() {
    let driver = document.getElementById("assignDriver").value;
    let vehicle = document.getElementById("assignVehicle").value;
    let date = document.getElementById("assignDate").value;

    if (!driver || !vehicle || !date) {
        alert("Please fill all assignment details");
        return;
    }

    assignments.push({driver, vehicle, date});

    document.getElementById("assignmentTable").innerHTML +=
        `<tr>
            <td>${driver}</td>
            <td>${vehicle}</td>
            <td>${date}</td>
            <td><button onclick="deleteRecord(this,'assignments')">Delete</button></td>
        </tr>`;

    document.getElementById("assignDriver").value = "";
    document.getElementById("assignVehicle").value = "";
    document.getElementById("assignDate").value = "";
}

function deleteRecord(button, type) {
    let row = button.parentElement.parentElement;
    let index = Array.from(row.parentElement.children).indexOf(row);

    row.remove();

    if (type === "vehicles") {
        vehicles.splice(index, 1);
        document.getElementById("totalVehicles").innerText = vehicles.length;
        document.getElementById("reportVehicles").innerText = vehicles.length;
    }

    if (type === "drivers") {
        drivers.splice(index, 1);
        document.getElementById("totalDrivers").innerText = drivers.length;
        document.getElementById("reportDrivers").innerText = drivers.length;
    }

    if (type === "maintenance") {
        maintenance.splice(index, 1);
        document.getElementById("totalMaintenance").innerText = maintenance.length;
    }

    if (type === "fuel") {
        fuel.splice(index, 1);
        document.getElementById("totalFuel").innerText = fuel.length;
    }

    if (type === "assignments") {
        assignments.splice(index, 1);
    }
}