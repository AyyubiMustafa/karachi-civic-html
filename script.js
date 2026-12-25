// Karachi Civic Helper - JavaScript
// Simple things only: variables, functions, onclick, onchange, if/else, arrays, for loop

var reports = [];      // all reports text
var reportIds = [];    // tracking ids
var rNames = [], rAreas = [], rProblems = [], rUrgency = [], rStatus = [];
var reportNumber = 1000;

function getDepartment(problem) {
  if (problem == "Garbage") { return "Karachi Waste Management"; }
  else if (problem == "Water Leakage") { return "Karachi Water Board"; }
  else if (problem == "Broken Road") { return "Karachi Development Authority"; }
  else if (problem == "Street Light") { return "KMC Street Light Department"; }
  else { return "Karachi Water and Sewerage Board"; }
}

function showDepartment() {
  var problem = document.getElementById("problem").value;
  document.getElementById("deptPreview").innerHTML = "Department: " + getDepartment(problem);
}

function selectProblem(problem) {
  document.getElementById("problem").value = problem;
  showDepartment();
  window.location.href = "#report";
}

document.getElementById("detail").onkeyup = function () {
  document.getElementById("charCount").innerHTML = this.value.length;
};

function makeComplaint() {
  var name = document.getElementById("name").value;
  var area = document.getElementById("area").value;
  var problem = document.getElementById("problem").value;
  var urgency = document.getElementById("urgency").value;
  var detail = document.getElementById("detail").value;

  if (name == "" || area == "" || detail == "") {
    alert("Please fill all boxes first.");
    return;
  }

  var department = getDepartment(problem);
  reportNumber = reportNumber + 1;
  var trackingId = "KCH-" + reportNumber;

  reports.push(trackingId + " - " + problem + " in " + area + " (" + name + ") - " + urgency);
  reportIds.push(trackingId);
  rNames.push(name); rAreas.push(area); rProblems.push(problem);
  rUrgency.push(urgency); rStatus.push("Pending");

  document.getElementById("result").innerHTML =
    "<div class='complaint-box'>" +
    "<p><b>Tracking ID:</b> " + trackingId + "</p>" +
    "<p><b>Name:</b> " + name + "</p><p><b>Area:</b> " + area + "</p>" +
    "<p><b>Problem:</b> " + problem + "</p><p><b>Urgency:</b> " + urgency + "</p>" +
    "<p><b>Detail:</b> " + detail + "</p>" +
    "<p><b>Send to:</b> " + department + "</p><p><b>Status:</b> Pending</p></div>";

  showAllReports();
  showAdmin();
}

function showAllReports() {
  var list = "";
  for (var i = 0; i < reports.length; i++) {
    list = list + "<div class='report-item'>" + reports[i] + "</div>";
  }
  if (list == "") { list = "<p class='text-muted small'>No reports yet.</p>"; }
  document.getElementById("allReports").innerHTML = list;
  document.getElementById("count").innerHTML = reports.length;
  document.getElementById("statTotal").innerHTML = reports.length;
}

function trackReport() {
  var id = document.getElementById("trackId").value;
  var found = "", status = "";
  for (var i = 0; i < reportIds.length; i++) {
    if (reportIds[i] == id) { found = reports[i]; status = rStatus[i]; }
  }
  if (found == "") {
    document.getElementById("trackResult").innerHTML =
      "<p class='text-danger fw-bold mt-2'>Report not found. ID check karo.</p>";
  } else {
    document.getElementById("trackResult").innerHTML =
      "<div class='complaint-box mt-2'><b>Found:</b> " + found +
      "<br><b>Status:</b> " + status + "</div>";
  }
}

// Admin table with filter + search
function showAdmin() {
  var filter = document.getElementById("filterProblem").value;
  var search = document.getElementById("searchBox").value.toLowerCase();
  var rows = "", pending = 0, solved = 0, high = 0;
  for (var i = 0; i < reportIds.length; i++) {
    if (rStatus[i] == "Pending") { pending++; } else { solved++; }
    if (rUrgency[i] == "High") { high++; }
    if (filter != "All" && rProblems[i] != filter) { continue; }
    if (search != "" && rAreas[i].toLowerCase().indexOf(search) == -1
        && rNames[i].toLowerCase().indexOf(search) == -1) { continue; }
    rows = rows + "<tr><td>" + reportIds[i] + "</td><td>" + rNames[i] + "</td><td>" +
      rAreas[i] + "</td><td>" + rProblems[i] + "</td><td>" + rUrgency[i] + "</td><td>" +
      rStatus[i] + "</td><td><button class='btn btn-sm btn-outline-success' onclick='solveReport(" + i + ")'>Solve</button> " +
      "<button class='btn btn-sm btn-outline-danger' onclick='deleteReport(" + i + ")'>Delete</button></td></tr>";
  }
  if (rows == "") { rows = "<tr><td colspan='7' class='text-muted'>No reports found.</td></tr>"; }
  document.getElementById("adminTable").innerHTML = rows;
  document.getElementById("statPending").innerHTML = pending;
  document.getElementById("statSolved").innerHTML = solved;
  document.getElementById("statHigh").innerHTML = high;
}

function solveReport(i) { rStatus[i] = "Solved"; showAdmin(); alert(reportIds[i] + " solved!"); }

function deleteReport(i) {
  reports.splice(i, 1); reportIds.splice(i, 1);
  rNames.splice(i, 1); rAreas.splice(i, 1); rProblems.splice(i, 1);
  rUrgency.splice(i, 1); rStatus.splice(i, 1);
  showAllReports(); showAdmin();
}

function sendMessage() {
  var n = document.getElementById("contactName").value;
  var e = document.getElementById("contactEmail").value;
  var m = document.getElementById("contactMsg").value;
  if (n == "" || e == "" || m == "") {
    document.getElementById("contactResult").innerHTML =
      "<span class='text-danger fw-bold'>Please fill all boxes.</span>";
    return;
  }
  document.getElementById("contactResult").innerHTML =
    "<span class='text-success fw-bold'>Thank you " + n + "! Message received.</span>";
}

function clearForm() {
  document.getElementById("name").value = "";
  document.getElementById("area").value = "";
  document.getElementById("detail").value = "";
  document.getElementById("charCount").innerHTML = "0";
  document.getElementById("result").innerHTML =
    "<p class='text-muted'>Your ready complaint will appear here.</p>";
}

function goTop() { window.scrollTo(0, 0); }
