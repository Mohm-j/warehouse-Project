import { useTranslation } from "react-i18next";
import logo_icon from "../assets/login_icon.svg";
import "./Layout.css";
import { useLogout } from "../hooks/useLogout";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const { i18n, t } = useTranslation();
  const logout = useLogout();

  const location = useLocation();

  const handleLanguageChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  return (
    <div className="container">
      <header dir="ltr">
        <div className="navbar">
          <div className="nav-left">
            <img src={logo_icon} alt="logo icon" />
            <p>
              Boto<span>Start.</span>
            </p>
          </div>
          <div className="nav-right">
            <div className="option-box">
              <select value={i18n.language} onChange={handleLanguageChange}>
                <option value="en">🇺🇸 English</option>
                <option value="fa">🇮🇷 فارسی</option>
              </select>
            </div>
            <div className="logout">
              {location.pathname !== "/login" && (
                <button onClick={logout}>{t("logout")}</button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main
        className="main-content"
        dir={i18n.language === "fa" ? "rtl" : "ltr"}
        lang={i18n.language}
      >
        {children}
      </main>

      <footer dir="ltr">
        <p>© 2025 Copyright: Botostart.com</p>
      </footer>
    </div>
  );
};

export default Layout;
