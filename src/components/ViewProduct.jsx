import { useState } from "react";
import "./ViewProduct.css";

export const ViewProduct = ({ products, onSearch, isViewMode, loading }) => {
  const [customerName, setCustomerName] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [errors, setErrors] = useState({}); // ✅ validation state

  const validate = () => {
    console.log("Validate");
    let newErrors = {};

    if (!customerName) {
      newErrors.customerName = "Enter at least one search field";
    }
    if (!fromDate && !toDate) {
      newErrors.date = "Select both From and To date";
    }

    if ((fromDate && !toDate) || (!fromDate && toDate)) {
      newErrors.date = "Select both From and To date";
    }

    // Optional: only alphabets
    if (customerName && !/^[a-zA-Z\s]+$/.test(customerName)) {
      newErrors.customerName = "Only letters allowed";
    }

    // Optional: min length
    if (customerName && customerName.trim().length < 2) {
      newErrors.customerName = "Minimum 2 characters required";
    }

    if ((fromDate && !toDate) || (!fromDate && toDate)) {
      newErrors.date = "Select both From and To date";
    }

    if (fromDate && toDate && fromDate > toDate) {
      newErrors.date = "From date cannot be greater than To date";
    }

    return newErrors;
  };

  const handleSearch = () => {
    // console.log("handle search", customerName);
    // console.log("handle search", fromDate);
    // console.log("handle search", toDate);
    // const validationErrors = validate();
    // console.log("validation error: ", validationErrors);

    // if (Object.keys(validationErrors).length > 0) {
    //   setErrors(validationErrors);
    //   return;
    // }

    // setErrors({}); // clear errors

    if (onSearch) {
      onSearch({ customerName, fromDate, toDate });
    }
  };

  return (
    <div className="table-container">
      {/* {loading && <div className="loader"></div>} */}
      <h2 className="title">Product List</h2>

      {isViewMode && (
        <div className="search-box">
          <div className="form-group">
            <input
              type="text"
              placeholder="Customer Name"
              className={errors.customerName ? "input-error" : ""}
              value={customerName}
              onChange={(e) => {
                setCustomerName(e.target.value);
              }}
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              value={fromDate}
              className={errors.date ? "input-error" : ""}
              onChange={(e) => {
                setFromDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: "" }));
              }}
            />
          </div>

          <div className="form-group">
            <input
              type="date"
              value={toDate}
              className={errors.date ? "input-error" : ""}
              onChange={(e) => {
                setToDate(e.target.value);
                setErrors((prev) => ({ ...prev, date: "" }));
              }}
            />
          </div>

          <button
            className="search-btn"
            disabled={loading}
            onClick={handleSearch}
          >
            {loading ? "Searching..." : "Search"}
          </button>

          {/* ✅ Error (no description styling needed, just red text) */}
          {errors.date && <span className="error">{errors.date}</span>}
        </div>
      )}
      {loading ? (
        <div className="loader"></div>
      ) : (
        <table className="product-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Product</th>
              <th>Quantity</th>
              <th>Price(₹)</th>
              <th>Created Date</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="5" className="no-data">
                  No products found
                </td>
              </tr>
            ) : (
              products.map((p) => (
                <tr key={p.productId}>
                  <td>{p.customerName}</td>
                  <td>{p.productName}</td>
                  <td>{p.quantity}</td>
                  <td>₹{p.price}</td>
                  <td>{p.createdDate}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};
