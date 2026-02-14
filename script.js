
let jobs = JSON.parse(localStorage.getItem("jobs")) || [];


function showJobs(){

let list = document.getElementById("jobList");

list.innerHTML = "";


jobs.forEach((job, index)=>{


list.innerHTML += `

<tr>

<td>${job.company}</td>

<td>${job.role}</td>

<td>${job.status}</td>

<td>

<button onclick="deleteJob(${index})">Delete</button>

</td>

</tr>

`;

});


}


function addJob(){


let company = document.getElementById("company").value;

let role = document.getElementById("role").value;

let status = document.getElementById("status").value;


if(company=="" || role==""){

alert("Enter details");

return;

}


jobs.push({company, role, status});


localStorage.setItem("jobs", JSON.stringify(jobs));


showJobs();


}


function deleteJob(index){

jobs.splice(index,1);

localStorage.setItem("jobs", JSON.stringify(jobs));

showJobs();

}


showJobs();
