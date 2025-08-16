import "./AdminDashboard.css";
import user_icon from "../../assets/user.png";
import search_icon from "../../assets/search.svg";
import setting_icon from "../../assets/setting.svg";
import { t } from "i18next";
import Modal from "../../components/Modal/Modal";
import { useState } from "react";
import ProductList from "../../components/ProductList/ProductList";
import { useProducts } from "../../hooks/useProducts";
import { useTitle } from "../../hooks/useTitle";

const AdminDashboard = () => {
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [page, setPage] = useState(1);

  const { products, totalPages } = useProducts(page, searchTerm);

  useTitle("Admin Dashboard");

  const handleAddProduct = () => {
    setSelectedProduct(null);
    setModalType("add");
    setShowModal(true);
  };

  const handleEditProduct = (product) => {
    setSelectedProduct(product);
    setModalType("edit");
    setShowModal(true);
  };

  const handleDeleteProduct = (product) => {
    setSelectedProduct(product);
    setModalType("delete");
    setShowModal(true);
  };

  return (
    <div className="admin-dash">
      <div className="search-box">
        <div className="search">
          <img src={search_icon} alt="search-icon" />
          <input
            type="text"
            placeholder={t("searchProducts")}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="user-info">
          <img src={user_icon} alt="user-icon" />
          <div className="user-info-text">
            <p>{t("milad")}</p>
            <p>{t("owner")}</p>
          </div>
        </div>
      </div>

      <div className="titles">
        <div className="title">
          <img src={setting_icon} alt="setting icon" />
          <p>{t("managingProducts")}</p>
        </div>
        <button className="add-btn" onClick={handleAddProduct}>
          {t("addProduct")}
        </button>
      </div>

      <div className="table-container">
        <ProductList
          products={products}
          onEdit={handleEditProduct}
          onDelete={handleDeleteProduct}
        />
      </div>

      {showModal && (
        <Modal
          setShowModal={setShowModal}
          type={modalType}
          product={selectedProduct}
        />
      )}

      <div className="pagination">
        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            className={page === i + 1 ? "active" : ""}
            onClick={() => setPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
};

export default AdminDashboard;
