import { t } from "i18next";
import edit_icon from "../../assets/edit.svg";
import delete_icon from "../../assets/trash.svg";
import "./ProductList.css";

const ProductList = ({ products, onEdit, onDelete }) => {
  return (
    <table>
      <thead>
        <tr>
          <th>{t("name")}</th>
          <th>{t("quantity")}</th>
          <th>{t("price")}</th>
          <th>{t("id")}</th>
          <th>{t("actions")}</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="5" style={{ textAlign: "center" }}>
              {t("noProducts")}
            </td>
          </tr>
        ) : (
          products.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.quantity}</td>
              <td>{p.price}</td>
              <td>{p.id}</td>
              <td>
                <div className="actions">
                  <img onClick={() => onEdit(p)} src={edit_icon} alt="edit" />
                  <img
                    onClick={() => onDelete(p)}
                    src={delete_icon}
                    alt="delete"
                  />
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
};

export default ProductList;
