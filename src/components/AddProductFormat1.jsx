import { useState } from "react";

export const AddProductFormat1 = ({ onAdd }) => {
  const [form, setForm] = useState({
    customerName: "",
    productName: "",
    quantity: "",
    price: "",
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.customerName.trim()) {
      err.customerName = true;
    }

    if (!form.productName.trim()) {
      err.productName = true;
    }

    if (!form.quantity || Number(form.quantity) <= 0) {
      err.quantity = true;
    }

    if (!form.price || Number(form.price) <= 0) {
      err.price = true;
    }

    return err;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({ ...form, [name]: value });

    // remove error when typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: false });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const err = validate();

    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }

    onAdd({
      ...form,
      quantity: Number(form.quantity),
      price: Number(form.price),
    });

    // reset form
    setForm({
      customerName: "",
      productName: "",
      quantity: "",
      price: "",
    });
  };

  return (
    <div className="card">
      <h2>Add Product</h2>

      <form onSubmit={handleSubmit} className="grid-form">
        <input
          name="customerName"
          placeholder="Customer Name"
          value={form.customerName}
          onChange={handleChange}
          className={errors.customerName ? "error-input" : ""}
        />

        <input
          name="productName"
          placeholder="Product Name"
          value={form.productName}
          onChange={handleChange}
          className={errors.productName ? "error-input" : ""}
        />

        <input
          type="number"
          name="quantity"
          placeholder="Quantity"
          value={form.quantity}
          onChange={handleChange}
          className={errors.quantity ? "error-input" : ""}
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className={errors.price ? "error-input" : ""}
        />

        <button className="submit-btn">Add Product</button>
      </form>
    </div>
  );
};
