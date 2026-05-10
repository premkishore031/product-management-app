import { useState } from "react";

export const AddProduct = ({ onAdd }) => {
  const [customerName, setCustomerName] = useState("");
  const [productName, setProductName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [price, setPrice] = useState("");
  const [createdDate, setCreatedDate] = useState("");
  const [updatedDate, setUpdatedDate] = useState("");

  const [errors, setErrors] = useState({});

  const validate = () => {
    let newErrors = {};

    if (!customerName.trim()) {
      newErrors.customername = "Customer name is required";
    }

    if (!productName.trim()) {
      newErrors.productname = "Product name is required";
    }

    if (!quantity) {
      newErrors.quantity = "Quantity is required";
    } else if (Number(quantity) <= 0) {
      newErrors.quantity = "Quantity must be greater than 0";
    }

    if (!price) {
      newErrors.price = "Price is required";
    } else if (Number(price) <= 0) {
      newErrors.price = "Price must be greater than 0";
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAdd({
      customerName,
      productName,
      quantity: Number(quantity),
      price: Number(price),
      createdDate,
      updatedDate,
    });

    //Reset
    setCustomerName("");
    setProductName("");
    setQuantity("");
    setPrice("");
    setCreatedDate("");
    setUpdatedDate("");
  };

  return (
    <div className="form-card">
      <h3>Add Product</h3>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <input
            placeholder="Customer Name"
            value={customerName}
            onChange={(e) => {
              setCustomerName(e.target.value);
              setErrors({ ...errors, customername: "" }); // ✅ clear error
            }}
          />
          <p className="error">{errors.customername || ""}</p>
        </div>
        <div className="form-group">
          <input
            placeholder="Product Name"
            value={productName}
            onChange={(e) => {
              setProductName(e.target.value);
              setErrors({ ...errors, productname: "" }); // ✅ clear error
            }}
          />
          <p className="error">{errors.productname || ""}</p>
        </div>
        <div className="form-group">
          <input
            type="number"
            placeholder="Quantity"
            value={quantity}
            onChange={(e) => {
              setQuantity(e.target.value);
              setErrors({ ...errors, quantity: "" });
            }}
          />
          <p className="error">{errors.quantity || ""}</p>
        </div>

        <div className="form-group">
          <input
            type="number"
            placeholder="Price"
            value={price}
            onChange={(e) => {
              setPrice(e.target.value);
              setErrors({ ...errors, price: "" });
            }}
          />
          <p className="error">{errors.price || ""}</p>
        </div>

        <button type="submit">Add</button>
      </form>
    </div>
  );
};
