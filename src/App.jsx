import { useEffect, useState } from "react";
import { AddProduct } from "./components/AddProduct";
import { ViewProduct } from "./components/ViewProduct";
import { PurchaseProduct } from "./components/PurchaseProduct";
import LogoutIcon from "@mui/icons-material/Logout";
// import { apiFet } from "./apiService";
import { apiFetch } from "./utility/APIService";

import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";
import "./App.css";
import { AddProductFormat1 } from "./components/AddProductFormat1";
import { API_URL } from "./const";
import Login from "./components/Login";
import { jwtDecode } from "jwt-decode";

const initialProducts = [
  {
    id: 1,
    customerName: "Kiran",
    productName: "Laptop",
    quantity: 5,
    price: 55000,
    createdDate: "2026-04-18",
    updatedDate: "2026-04-20",
  },
  {
    id: 2,
    customerName: "Raj",
    productName: "Mobile",
    quantity: 15,
    price: 15000,
    createdDate: "2026-04-17",
    updatedDate: "2026-04-28",
  },
  {
    id: 3,
    customerName: "Jerin",
    productName: "Headphones",
    quantity: 25,
    price: 2000,
    createdDate: "2026-04-20",
    updatedDate: "2026-04-21",
  },
  {
    id: 4,
    customerName: "Alexa",
    productName: "Keyboard",
    quantity: 10,
    price: 1200,
    createdDate: "2026-04-15",
    updatedDate: "2026-04-16",
  },
  {
    id: 5,
    customerName: "Dave",
    productName: "Mouse",
    quantity: 20,
    price: 800,
    createdDate: "2026-04-19",
    updatedDate: "2026-04-22",
  },
];
function App() {
  const [token, setToken] = useState(localStorage.getItem("accessToken")); // 🔥 JWT

  const [activeTab, setActiveTab] = useState("add");
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editProduct, setEditProduct] = useState(null);
  const [deleteId, setDeleteId] = useState(null);
  const [showTableAfterAdd, setShowTableAfterAdd] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [role, setRole] = useState(localStorage.getItem("role"));
  // ================= LOGIN =================
  const handleLogin = (jwtToken) => {
    localStorage.setItem("accessToken", jwtToken);
    setToken(jwtToken);
  };

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    localStorage.removeItem("role");

    setToken(null);
    setRole(null);
  };

  const fetchProducts = async () => {
    console.log("API_URL", API_URL);
    setLoading(true);
    try {
      // const response = await fetch(`${API_URL}/api/products`, {
      //   headers: {
      //     Authorization: `Bearer ${token}`, // ✅ ADD
      //   },
      // });
      const response = await apiFetch("/api/products");
      const productList = await response.json();
      console.log("productList::", productList);
      const sortedProducts = productList.sort(
        (a, b) => b.productId - a.productId,
      );
      console.log("Sorted productList::", productList);
      setProducts(sortedProducts);
      setFilteredProducts(sortedProducts);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  useEffect(() => {
    console.log("INIT useEffect");

    const params = new URLSearchParams(window.location.search);

    const accessToken = params.get("accessToken");
    const refreshToken = params.get("refreshToken");

    // OAuth Login
    if (accessToken && refreshToken) {
      const decoded = jwtDecode(accessToken);

      const userRole = decoded?.roles?.[0] || decoded?.role || "USER";

      localStorage.setItem("accessToken", accessToken);
      localStorage.setItem("refreshToken", refreshToken);
      localStorage.setItem("role", userRole);

      setRole(userRole);
      setToken(accessToken);
      setActiveTab(userRole === "ADMIN" ? "add" : "view");

      // remove tokens from URL
      window.history.replaceState({}, document.title, "/");
    } else {
      // Existing login after refresh
      const storedToken = localStorage.getItem("accessToken");
      const storedRole = localStorage.getItem("role");

      if (storedToken) {
        setToken(storedToken);
        setRole(storedRole);
        setActiveTab(storedRole === "ADMIN" ? "add" : "view");
      }
    }
  }, []);

  // useEffect(() => {
  //   if (token) {
  //     fetchProducts();
  //   }
  // }, [token]);

  useEffect(() => {
    console.log("first useEffect" + token);
    if (token) {
      const userRole = localStorage.getItem("role");
      console.log("userRole", localStorage.getItem("role"));
      setActiveTab(userRole === "ADMIN" ? "add" : "view");
      setRole(userRole);

      if (userRole === "USER") {
        fetchProducts();
      }
    }
  }, [token]);

  // useEffect(() => {
  //   console.log("second useEffect");
  //   const params = new URLSearchParams(window.location.search);

  //   const accessToken = params.get("accessToken");

  //   const refreshToken = params.get("refreshToken");

  //   console.log("accessToken::", accessToken);
  //   console.log("refreshToken::", refreshToken);

  //   if (accessToken && refreshToken) {
  //     const decoded = jwtDecode(accessToken);

  //     console.log("Decoded JWT:", decoded);

  //     const userRole = decoded?.role?.[0] || decoded?.role || "USER";

  //     localStorage.setItem("role", userRole);

  //     setRole(userRole);
  //     localStorage.setItem("accessToken", accessToken);

  //     localStorage.setItem("refreshToken", refreshToken);
  //     setActiveTab(userRole === "ADMIN" ? "add" : "view");

  //     setToken(accessToken);
  //     // fetchProducts();

  //     // OPTIONAL:
  //     // remove token from URL
  //     window.history.replaceState({}, document.title, "/");
  //   }
  // }, []);

  //Add Product
  const addProduct = async (product) => {
    try {
      console.log("Sending product:", product);

      // const response = await fetch(`${API_URL}/api/products`, {
      //   method: "POST",
      //   headers: {
      //     "Content-Type": "application/json",
      //     Authorization: `Bearer ${token}`, // ✅ ADD THIS
      //   },
      //   body: JSON.stringify(product),
      // });
      const response = await apiFetch("/api/products", {
        method: "POST",
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error("Failed to save product");
      }

      const savedProduct = await response.json();

      console.log("Saved from backend:", savedProduct);

      // ✅ Update UI with DB response
      setProducts((prev) => [savedProduct, ...prev]);
      setFilteredProducts((prev) => [savedProduct, ...prev]);

      setShowTableAfterAdd(true);
    } catch (error) {
      console.error("Error:", error);
      alert("Failed to add product");
    }
  };

  const purchaseProduct = (id) => {
    setProducts((prev) =>
      prev.map((p) =>
        p.id === id
          ? {
              ...p,
              quantity: p.quantity > 0 ? p.quantity - 1 : 0,
            }
          : p,
      ),
    );
  };

  //handle search
  // const handleSearch = ({ customerName, fromDate, toDate }) => {
  //   console.log("hndle search");
  //   let result = products;

  //   if (customerName) {
  //     result = result.filter((p) =>
  //       p.customerName?.toLowerCase().includes(customerName.toLowerCase()),
  //     );
  //   }

  //   if (fromDate) {
  //     result = result.filter((p) => p.createdDate >= fromDate);
  //   }

  //   if (toDate) {
  //     result = result.filter((p) => p.createdDate <= toDate);
  //   }

  //   setFilteredProducts(result);
  // };

  // const handleSearch = async ({ customerName, fromDate, toDate }) => {
  //   console.log("handle search API call", fromDate);

  //   try {
  //     let url = `http://localhost:8080/api/products/search?customerName=${customerName}&fromDate=${fromDate}&toDate=${toDate}`;

  //     const response = await fetch(url);
  //     console.log("response", response);
  //     if (!response.ok) {
  //       const errorMsg = await response.text();
  //       alert(errorMsg); // show 400 errors from backend
  //       return;
  //     }

  //     const data = await response.json();

  //     console.log("API response:", data);

  //     const sortedProducts = data.sort(
  //       (a, b) => new Date(b.productId) - new Date(a.productId),
  //     );

  //     setFilteredProducts(sortedProducts); // ✅ update table data
  //   } catch (error) {
  //     console.error("Error while searching:", error);
  //   }
  // };

  const handleSearch = async ({ customerName, fromDate, toDate }) => {
    try {
      setLoading(true); // ✅ start loader

      setError(""); // clear old errors
      console.log("customername::", customerName);

      // ❌ Case: No customer
      if (!customerName) {
        setError("Customer Name Required");
        console.log("error::", error);
        return;
      }

      // ❌ Case: No date
      if (!fromDate || !toDate) {
        setError("Select the date");
        return;
      }

      // ❌ Case: Invalid date
      if (fromDate > toDate) {
        setError("Invalid date choosed");
        return;
      }
      // ✅ Parallel API calls
      // const [customerRes, dateRes] = await Promise.all([
      //   fetch(
      //     `${API_URL}/api/products/searchByCustomer?customerName=${customerName}`,
      //     {
      //       headers: {
      //         Authorization: `Bearer ${token}`, // ✅ ADD
      //       },
      //     },
      //   ),
      //   fetch(
      //     `${API_URL}/api/products/searchByDate?fromDate=${fromDate}&toDate=${toDate}`,
      //     {
      //       headers: {
      //         Authorization: `Bearer ${token}`, // ✅ ADD
      //       },
      //     },
      //   ),
      // ]);
      const [customerRes, dateRes] = await Promise.all([
        apiFetch(`/api/products/searchByCustomer?customerName=${customerName}`),
        apiFetch(
          `/api/products/searchByDate?fromDate=${fromDate}&toDate=${toDate}`,
        ),
      ]);

      console.log("customerRes::", customerRes);

      // ❌ Handle API errors
      if (!customerRes.ok) {
        setError(await customerRes.text());
        return;
      }

      if (!dateRes.ok) {
        setError(await dateRes.text());
        return;
      }

      const customerData = await customerRes.json();
      const dateData = await dateRes.json();

      // 🔥 INTERSECTION (FAST)
      const dateMap = new Map(dateData.map((d) => [d.productId, d]));

      const finalData = customerData.filter((c) => dateMap.has(c.productId));

      // ✅ Case: No records
      setFilteredProducts(finalData);
    } catch (error) {
      console.error(error);
      setError("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  //Update Button Click
  const handleUpdateClick = (product) => {
    console.log("Update clicked:", product);
    setEditProduct({ ...product });
  };

  // Save Updated Product
  const handleSave = () => {
    setProducts((prev) =>
      prev.map((p) => (p.id === editProduct.id ? editProduct : p)),
    );
    setEditProduct(null);
  };

  //Delete Product
  const handleDelete = (id) => {
    setDeleteId(id); // open dialog

    // const isConfirmed = window.confirm(
    //   "Are you sure you want to delete this product?",
    // );

    // if (isConfirmed) {
    //   setProducts((prev) => prev.filter((p) => p.id !== id));
    // }
    // setProducts((prev) => prev.filter((p) => p.id !== id));
  };

  //handle Confirm popup
  const confirmDelete = () => {
    setProducts((prev) => prev.filter((p) => p.id !== deleteId));
    setDeleteId(null); // close dialog
  };

  const handleAdd = () => {
    setActiveTab("add");
    setShowTableAfterAdd(false);
  };

  const handleViewTab = () => {
    setActiveTab("view");
    setShowTableAfterAdd(true);
    fetchProducts();
  };

  if (!token) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="container">
      <div
        style={{
          position: "relative",
          padding: "15px",
          backgroundColor: "#f5f5f5",
          textAlign: "center",
        }}
      >
        <h2 style={{ margin: 0 }}>Product Management App</h2>

        <div
          style={{
            position: "absolute",
            right: "20px",
            top: "50%",
            transform: "translateY(-50%)",
          }}
        >
          <LogoutIcon
            onClick={handleLogout}
            style={{ cursor: "pointer", color: "#007bff" }}
          />
        </div>
      </div>

      {/* <button onClick={handleLogout}>Logout</button> */}
      <div className="tabs">
        {role === "ADMIN" && (
          <button
            className={activeTab === "add" ? "active" : ""}
            onClick={handleAdd}
          >
            Add Product
          </button>
        )}
        <button
          className={activeTab === "view" ? "active" : ""}
          onClick={handleViewTab}
        >
          View Product
        </button>
        {/* <button
          className={activeTab === "purchase" ? "active" : ""}
          onClick={() => setActiveTab("purchase")}
        >
          Purchase
        </button> */}
      </div>
      <hr />
      {error && <div className="error">{error}</div>}
      {/* {activeTab === "add" && <AddProduct onAdd={addProduct} />} */}
      {activeTab === "add" && role === "ADMIN" && (
        <>
          <AddProductFormat1 onAdd={addProduct} />

          {/* ✅ Show table ONLY after add */}
          {showTableAfterAdd && (
            <ViewProduct products={products} isViewMode={false} />
          )}
        </>
      )}

      {/* VIEW TAB */}
      {activeTab === "view" && (
        <ViewProduct
          products={filteredProducts}
          onSearch={handleSearch} // ✅ FIX
          onUpdate={handleUpdateClick}
          onDelete={handleDelete}
          isViewMode={true}
          loading={loading}
        />
      )}

      {editProduct && (
        <div className="modal">
          <div className="modal-content">
            <h3>Update Product</h3>

            <input
              type="text"
              value={editProduct.name}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  name: e.target.value,
                })
              }
            />

            <input
              type="number"
              value={editProduct.quantity}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  quantity: Number(e.target.value),
                })
              }
            />

            <input
              type="number"
              value={editProduct.price}
              onChange={(e) =>
                setEditProduct({
                  ...editProduct,
                  price: Number(e.target.value),
                })
              }
            />

            <div className="modal-buttons">
              <button className="btn-save" onClick={handleSave}>
                Save
              </button>

              <button
                className="btn-cancel"
                onClick={() => setEditProduct(null)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {activeTab === "purchase" && (
        <PurchaseProduct products={products} onPurchase={purchaseProduct} />
      )}

      <Dialog open={Boolean(deleteId)} onClose={() => setDeleteId(null)}>
        <DialogTitle>Confirm Delete</DialogTitle>

        <DialogContent>
          Are you sure you want to delete this product?
        </DialogContent>

        <DialogActions>
          <Button
            size="delete"
            onClick={() => setDeleteId(null)}
            sx={{ fontSize: "12px", padding: "4px 10px" }}
          >
            Cancel
          </Button>

          <Button
            size="small"
            onClick={confirmDelete}
            color="error"
            variant="contained"
            sx={{ fontSize: "12px", padding: "4px 10px" }}
          >
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default App;
