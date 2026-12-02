function showMessage() {
    document.getElementById("message").innerHTML =
        "Welcome to my Azure Journey!";
}

function sayHello() {
    let name =
        document.getElementById("userName").value;

    document.getElementById("greeting").innerHTML =
        "Hello " + name + "!";
}