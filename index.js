// Email is assembled here so the address isn't sitting in the page source for scrapers.
document.addEventListener("click", function (e) {
    if (e.target && e.target.matches("a.email")) {
        e.preventDefault();
        window.open("znvygb:znggurjzbeebar1@tznvy.pbz".replace(/[A-Z]/gi, c =>
            "NOPQRSTUVWXYZABCDEFGHIJKLMnopqrstuvwxyzabcdefghijklm"[
            "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".indexOf(c)]));
    }
});
