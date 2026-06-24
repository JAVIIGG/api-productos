const mongoose = require('mongoose');

const productSchema = new mongoose.Schema(
  {
    nombre: {
      type: String,
      required: true,
      trim: true,
    },
    precio: {
      type: Number,
      required: true,
      min: 0,
    },
    categoria: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true } // agrega createdAt y updatedAt automáticamente
);

module.exports = mongoose.model('Product', productSchema);
