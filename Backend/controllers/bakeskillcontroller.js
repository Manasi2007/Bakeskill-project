const BakeSkill =
require("../models/bakeskillModel");

// CREATE
const createSkill = async (
  req,
  res
) => {

  try {

    const newSkill =
      new BakeSkill({

        name: req.body.name,

        description:
          req.body.description,

        image: req.file
          ? req.file.filename
          : ""
      });

    const savedSkill =
      await newSkill.save();

    res
      .status(201)
      .json(savedSkill);

  } catch (err) {

    console.log(err);

    res
      .status(500)
      .json(err);
  }
};

// GET
const getSkills = async (
  req,
  res
) => {

  try {

    const skills =
      await BakeSkill.find();

    res
      .status(200)
      .json(skills);

  } catch (err) {

    console.log(err);

    res
      .status(500)
      .json(err);
  }
};

// DELETE
const deleteSkill = async (
  req,
  res
) => {

  try {

    await BakeSkill.findByIdAndDelete(
      req.params.id
    );

    res.json({
      message:
        "Deleted Successfully"
    });

  } catch (err) {

    console.log(err);

    res
      .status(500)
      .json(err);
  }
};

// EXPORT
module.exports = {
  createSkill,
  getSkills,
  deleteSkill
};