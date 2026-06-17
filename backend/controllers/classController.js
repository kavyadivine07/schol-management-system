const Class = require("../models/Class");

// Add Class
const addClass = async (req, res) => {
  try {
    const newClass = await Class.create(req.body);

    res.status(201).json({
      success: true,
      class: newClass
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};

// View Classes
const getClasses = async (req, res) => {
  try {
    const classes = await Class.find();

    res.status(200).json({
      success: true,
      classes
    });
  } catch (err) {
    res.status(500).json({
      success: false,
      message: err.message
    });
  }
};
const updateClass = async (req, res) => {
  try {

    const updatedClass =
      await Class.findByIdAndUpdate(
        req.params.id,
        req.body,
        {
          returnDocument: "after"
        }
      );

    res.json({
      success: true,
      class: updatedClass
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};

const deleteClass = async (req, res) => {
  try {

    await Class.findByIdAndDelete(
      req.params.id
    );

    res.json({
      success: true,
      message: "Class Deleted"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};


module.exports = {
  addClass,
  getClasses,
  updateClass,
  deleteClass
};