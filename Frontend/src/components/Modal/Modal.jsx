import "./Modal.css";
import modal_delete_icon from "../../assets/modal.png";
import { t } from "i18next";
import { useProducts } from "../../hooks/useProducts";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { productSchema } from "../../validations/validationSchemas";

const Modal = ({ setShowModal, type, product }) => {
  const { addProduct, editProduct, deleteProduct } = useProducts();

  const closeModal = () => setShowModal(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(productSchema(t)),
    defaultValues: {
      name: product?.name || "",
      quantity: product?.quantity || "",
      price: product?.price || "",
    },
  });

  const onSubmit = (data) => {
    if (type === "add") {
      addProduct({
        name: data.name,
        quantity: Number(data.quantity),
        price: Number(data.price),
      });
    }
    if (type === "edit") {
      editProduct({
        id: product.id,
        productData: {
          name: data.name,
          quantity: Number(data.quantity),
          price: Number(data.price),
        },
      });
    }
    closeModal();
  };

  const handleDelete = () => {
    deleteProduct(product.id);
    closeModal();
  };

  const renderContent = () => {
    switch (type) {
      case "delete":
        return (
          <div className="modal-delete">
            <img
              src={modal_delete_icon}
              alt="modal icon"
              className="modal-icon"
            />
            <p className="modal-text">{t("areYouSureDelete")}</p>
            <div className="modal-actions">
              <button className="confirm-btn" onClick={handleDelete}>
                {t("delete")}
              </button>
              <button className="cancel-btn" onClick={closeModal}>
                {t("cancel")}
              </button>
            </div>
          </div>
        );

      case "add":
      case "edit":
        return (
          <form className="modal-form" onSubmit={handleSubmit(onSubmit)}>
            <h2>{type === "add" ? t("addProduct") : t("editProduct")}</h2>

            <label>{t("productName")}</label>
            <input
              type="text"
              placeholder={t("productName")}
              {...register("name")}
            />
            {errors.name && <span className="error">{errors.name.message}</span>}

            <label>{t("quantity")}</label>
            <input
              type="number"
              placeholder={t("quantity")}
              {...register("quantity")}
            />
            {errors.quantity && (
              <span className="error">{errors.quantity.message}</span>
            )}

            <label>{t("price")}</label>
            <input
              type="number"
              placeholder={t("price")}
              {...register("price")}
            />
            {errors.price && (
              <span className="error">{errors.price.message}</span>
            )}

            <div className="modal-actions">
              <button type="submit" className="confirm-btn">
                {type === "add" ? t("addProduct") : t("editProduct")}
              </button>
              <button type="button" className="cancel-btn" onClick={closeModal}>
                {t("cancel")}
              </button>
            </div>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">{renderContent()}</div>
    </div>
  );
};

export default Modal;
