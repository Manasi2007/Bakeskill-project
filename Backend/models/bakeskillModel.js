const mongoose =
require("mongoose");

const bakeSkillSchema =
new mongoose.Schema({

  name: {
    type: String,
    required: true
  },

  description: {
    type: String,
    required: true
  },

  image: {
    type: String,
    required: false
  }

}, {
  timestamps: true
});

const BakeSkill =
mongoose.model(
  "BakeSkill",
  bakeSkillSchema
);

module.exports =
BakeSkill;