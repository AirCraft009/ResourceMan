import * as sys from "systeminformation";
import express from "express";

const app = express();

app.get("/api/cpu-load", (req, res) => {
    sys.currentLoad().then(data => {
        res.json(data);
        return
    }).catch(err => {
        throw err;
    })
})

app.get("/api/ram", (req, res) => {
    sys.mem().then(data => {
        res.json(data);
        return
    }).catch(err => {
        throw err;
    })
})

app.get("/api/process", (req, res) => {
    sys.processes().then(data => {
        res.json(data);
        return
    }).catch(err => {
        throw err;
    })
})

app.listen(3000, () => {
    console.log("Server is running on http://localhost:3000");
})