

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
