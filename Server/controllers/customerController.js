// const fs = require("fs");
// const path = require("path");

// const DATA_FILE = path.join(__dirname, "../customerData.json");

// // 🔹 Helper to read data
// function readData() {
//   if (!fs.existsSync(DATA_FILE)) {
//     fs.writeFileSync(DATA_FILE, JSON.stringify({ customers: [] }, null, 2));
//   }
//   const fileData = fs.readFileSync(DATA_FILE, "utf8");
//   return JSON.parse(fileData);
// }

// // 🔹 Helper to write data
// function writeData(customerData) {
//   fs.writeFileSync(DATA_FILE, JSON.stringify(customerData, null, 2));
// }

// // ✅ GET all customers
// exports.getAllCustomers = (req, res) => {
//   try {
//     const customerData = readData();
//     res.status(200).json({ success: true, customers: customerData.customers });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Error reading customer data" });
//   }
// };

// // ✅ GET customer by ID
// exports.getCustomerById = (req, res) => {
//   try {
//     const customerData = readData();
//     const id = parseInt(req.params.id);
//     const customer = customerData.customers.find((c) => c.id === id);

//     if (!customer) {
//       return res.status(404).json({ success: false, message: "Customer not found" });
//     }

//     res.status(200).json({ success: true, customer });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Error reading customer data" });
//   }
// };

// // ✅ POST - Add a new customer
// exports.createCustomer = (req, res) => {
//   try {
//     const { fname, lname, mobile, email, address } = req.body;

//     if (!fname || !lname || !mobile || !email || !address) {
//       return res.status(400).json({ success: false, message: "All fields are required" });
//     }

//     const customerData = readData();
//     const newCustomer = {
//       id: customerData.customers.length
//         ? customerData.customers[customerData.customers.length - 1].id + 1
//         : 1,
//       fname,
//       lname,
//       mobile,
//       email,
//       address
//     };

//     customerData.customers.push(newCustomer);
//     writeData(customerData);

//     res.status(201).json({ success: true, message: "Customer added", customer: newCustomer });
//   } catch (err) {
//     console.error(err);
//     res.status(500).json({ success: false, message: "Error adding customer" });
//   }
// };

// // ✅ PUT - Update customer by ID
// exports.updateCustomer = (req, res) => {
//   try {
//     const { fname, lname, mobile, email, address } = req.body;
//     const customerData = readData();
//     const id = parseInt(req.params.id);
//     const index = customerData.customers.findIndex((c) => c.id === id);

//     if (index === -1) {
//       return res.status(404).json({ success: false, message: "Customer not found" });
//     }

//     const customer = customerData.customers[index];
//     customerData.customers[index] = {
//       ...customer,
//       fname: fname || customer.fname,
//       lname: lname || customer.lname,
//       mobile: mobile || customer.mobile,
//       email: email || customer.email,
//       address: address || customer.address
//     };

//     writeData(customerData);

//     res.status(200).json({ success: true, message: "Customer updated", customer: customerData.customers[index] });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Error updating customer" });
//   }
// };

// // ✅ DELETE - Remove customer by ID
// exports.deleteCustomer = (req, res) => {
//   try {
//     const customerData = readData();
//     const id = parseInt(req.params.id);
//     const newCustomers = customerData.customers.filter((c) => c.id !== id);

//     if (newCustomers.length === customerData.customers.length) {
//       return res.status(404).json({ success: false, message: "Customer not found" });
//     }

//     customerData.customers = newCustomers;
//     writeData(customerData);

//     res.status(200).json({ success: true, message: `Customer with ID ${id} deleted successfully` });
//   } catch (err) {
//     res.status(500).json({ success: false, message: "Error deleting customer" });
//   }
// };

const Customer = require('../models/customer.model');

// 🟢 Add new customer
exports.createCustomer = async (req, res) => {
  try {
    const { email, mobile } = req.body;

    // ✅ Check if customer already exists (by email or mobile)
    const existingCustomer = await Customer.findOne({
      $or: [{ email }, { mobile }],
    });

    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Customer already registered with this email or mobile number plz provide oter email and mobile number",
      });
    }

    // ✅ Create new customer
    const customer = await Customer.create(req.body);
    res.status(201).json({
      success: true,
      message: "Customer created successfully",
      data: customer,
    });
  } catch (error) {
    // ✅ Handle Mongo duplicate key error (E11000)
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Customer already registered witCustomer already registered with this email or mobile number ",
      });
    }
    res.status(400).json({ success: false, message: error.message });
  }
};

// 🔵 Get all customers
exports.getAllCustomers = async (req, res) => {
  try {
    const customers = await Customer.find();
    res.status(200).json({
      success: true,
      count: customers.length,
      data: customers,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// 🟣 Get single customer by ID
exports.getCustomerById = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer)
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });

    res.status(200).json({ success: true, data: customer });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// 🟠 Update customer
exports.updateCustomer = async (req, res) => {
  try {
    const { email, mobile } = req.body;

    // ✅ Prevent updating to an already existing email or mobile
    const existingCustomer = await Customer.findOne({
      $or: [{ email }, { mobile }],
      _id: { $ne: req.params.id }, // exclude current user
    });

    if (existingCustomer) {
      return res.status(400).json({
        success: false,
        message: "Email or mobile number already in use by another customer",
      });
    }

    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!customer)
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });

    res.status(200).json({
      success: true,
      message: "Customer updated successfully",
      data: customer,
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// 🔴 Delete customer
exports.deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer)
      return res
        .status(404)
        .json({ success: false, message: "Customer not found" });

    res.status(200).json({
      success: true,
      message: "Customer deleted successfully",
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
