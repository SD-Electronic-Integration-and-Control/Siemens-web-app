const mysql = require("mysql2");

let ip = document.getElementById("address");
let uname = document.getElementById("username");
let pass = document.getElementById("password");

const database = mysql.createConnection({
    host: ip,
    user: uname,
    password: pass,
    database: 'test'
});

function sqlQuery(query)
{
    database.connect((err) => {
        if (err) {
            console.error(`Connection failed: ${err.message}`);
            return;
        }
        database.query(query, (err, results) => {
            if (err) throw err;
            database.end();
        });
    });
}