const mysql = require("mysql");
const express = require("express");
//step 2
const app = express();

// step four DB connection

const myConnectionInfo = mysql.createConnection({
  user: "myDBuser",
  password: "myDBuser1",
  database: "myDB",
  host: "localhost",
});

app.get("/test", (req, res) => {
  res.send("Backend is running");
});
//step five connection the DB

myConnectionInfo.connect((err) => {
  if (err) {
    console.log("error");
  } else {
    console.log("DB connected Successfully");
  }
});

//step 3
let PORT = 4700;
app.listen(PORT, () => {
  console.log(`server is running on port ${PORT}`);
});

// how to create a DB table

// app.get("/install", (req, res) => {
//   // products table
//   let createProducts = `CREATE TABLE if not exists Products(
//         product_id int auto_increment,
//         product_url varchar(255) not null,
//         product_name varchar(255) not null,
//         PRIMARY KEY (product_id)
//     ) ENGINE=InnoDB`;

//   // product description table
//   let createProductDescription = `CREATE TABLE if not exists ProductDescription(
//       description_id int auto_increment,
//       product_id int not null,
//       product_brief_description varchar(255) not null,
//       product_description varchar(255) not null,
//       product_img varchar(255) not null,
//       product_link varchar(255) not null,
//       PRIMARY KEY (description_id),
//       FOREIGN KEY (product_id) REFERENCES Products(product_id)
//     ) ENGINE=InnoDB`;

//   // product price table
//   let createProductPrice = `CREATE TABLE if not exists ProductPrice(
//       price_id int auto_increment,
//       product_id int not null,
//       starting_price varchar(255) not null,
//       price_range varchar(255) not null,
//       PRIMARY KEY (price_id),
//       FOREIGN KEY (product_id) REFERENCES Products(product_id)
//     ) ENGINE=InnoDB`;

//   mysqlConnection.query(createProducts, (err) => {
//     if (err) {
//       console.log(err);
//       return res.status(500).send("Error creating Products table");
//     }
//     mysqlConnection.query(createProductDescription, (err) => {
//       if (err) {
//         console.log(err);
//         return res.status(500).send("Error creating ProductDescription table");
//       }
//       mysqlConnection.query(createProductPrice, (err) => {
//         if (err) {
//           console.log(err);
//           return res.status(500).send("Error creating ProductPrice table");
//         }
//         res.send("Tables Created");
//       });
//     });
//   });
// });
