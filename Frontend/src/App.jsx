import { useTranslation } from "react-i18next";
import i18n from "../src/translation/i18n";
import { useEffect } from "react";
import Layout from "./Layout/Layout";
import { ToastContainer } from "react-toastify";
import AppRoutes from "./routes/AppRoutes";

const App = () => {
  const { i18n } = useTranslation();

  useEffect(() => {
    const direction = i18n.language === "fa" ? "rtl" : "ltr";
    document.documentElement.setAttribute("dir", direction);
    document.documentElement.setAttribute("lang", i18n.language);
  }, [i18n.language]);

  return (
    <div>
      <Layout>
        <AppRoutes />
      </Layout>
      <ToastContainer position="top-right" autoClose={2000} />
    </div>
  );
};

export default App;
