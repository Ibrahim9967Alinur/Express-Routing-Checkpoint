const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Set EJS as template engine
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// Serve static files (CSS)
app.use(express.static(path.join(__dirname, "public")));

// Middleware to check working hours
const workingHoursMiddleware = (req, res, next) => {
    const now = new Date();
    const day = now.getDay(); // Sunday = 0, Monday = 1, ...
    const hour = now.getHours();

    const isWeekday = day >= 1 && day <= 5;
    const isWorkingHour = hour >= 9 && hour < 17;

    if (isWeekday && isWorkingHour) {
        next(); // Allow access
    } else {
        res.send("<h1>Sorry! Our site is only available Monday–Friday, 9 AM to 5 PM.</h1>");
    }
};

app.use(workingHoursMiddleware);

// Routes
app.get("/", (req, res) => {
    res.render("home");
});

app.get("/services", (req, res) => {
    res.render("services");
});

app.get("/contact", (req, res) => {
    res.render("contact");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
