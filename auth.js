// Utility to handle login state and logout
const Auth = {
    checkAccess: () => {
        if (!localStorage.getItem("isLoggedIn")) {
            window.location.href = "index.html";
        }
    },
    logout: () => {
        localStorage.removeItem("isLoggedIn");
        window.location.href = "index.html";
    }
};