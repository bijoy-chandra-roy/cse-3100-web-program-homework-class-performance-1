function passwordManager() {
    const pass = document.getElementById("pass").value;
    console.log(pass);
    const not = document.getElementById("not").value;

    if (pass !== not) {
        alert("Password did not match!");
        return false;
    }
    return true;
}