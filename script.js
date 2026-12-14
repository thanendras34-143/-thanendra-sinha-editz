
const whatsappNumber = "91XXXXXXXXXX";

function selectPlan(plan) {
    document.getElementById("plan").value = plan;
    document.getElementById("order").scrollIntoView({
        behavior: "smooth"
    });
}

document.getElementById("orderForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value;
    const social = document.getElementById("youtube").value;
    const mobile = document.getElementById("mobile").value;
    const service = document.getElementById("service").value;
    const plan = document.getElementById("plan").value;
    const details = document.getElementById("details").value;

    const message =
`NEW VIDEO EDITING ORDER

Name: ${name}
Social ID: ${social}
Contact: ${mobile}
Service: ${service}
Plan: ${plan}

Requirements: ${details}`;

    const url = "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");
});
