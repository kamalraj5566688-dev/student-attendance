function checkAttendance() {
  let total = document.getElementById("total").value;
  let attended = document.getElementById("attended").value;
  let result = document.getElementById("result");

  total = parseInt(total);
  attended = parseInt(attended);

  if (isNaN(total) || isNaN(attended) || total <= 0 || attended < 0 || attended > total) {
    result.innerHTML = "<span style='color:red;'>Invalid input values.</span>";
    return;
  }

  let percentage = (attended / total) * 100;
  let status = percentage >= 75 ? 
      "<span style='color:green;'>Eligible for exam ✅</span>" : 
      "<span style='color:red;'>Not Eligible for exam ❌</span>";

  result.innerHTML = `Attendance Percentage: ${percentage.toFixed(2)}% <br> Status: ${status}`;
}
