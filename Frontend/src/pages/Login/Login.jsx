import "./Login.css";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { loginSchema, signupSchema } from "../../validations/validationSchemas";
import { useLogin, useSignup } from "../../hooks/useAuth";
import login_icon from "../../assets/login_icon.svg";
import { useNavigate } from "react-router-dom";
import { useSetAuthUser } from "../../hooks/useAuthUser";
import { toast } from "react-toastify";
import { useTitle } from "../../hooks/useTitle";

const Login = () => {
  const { t } = useTranslation();
  const [signState, setSignState] = useState("login");
  const navigate = useNavigate();
  const setAuthUser = useSetAuthUser();

  useTitle("Login");

  const schema = signState === "login" ? loginSchema(t) : signupSchema(t);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    reset();
  }, [signState, reset]);

  const loginMutation = useLogin();
  const signupMutation = useSignup();

  const onSubmit = (data) => {
    const payload = {
      username: data.name,
      password: data.password,
    };

    if (signState === "login") {
      loginMutation.mutate(payload, {
        onSuccess: (res) => {
          if (res?.token) {
            localStorage.setItem("token", res.token);

            setAuthUser(res.user);
            toast.success(t("loginSuccess"));
            navigate("/dashboard");
          } else {
            toast.error(t("loginFailedNoToken"));
          }
        },
        onError: () => {
          toast.error(t("loginFailed"));
        },
      });
    } else {
      signupMutation.mutate(payload, {
        onSuccess: (res) => {
          if (res?.token) {
            localStorage.setItem("token", res.token);
            setAuthUser(res.user);
            toast.success(t("signupSuccess"));
            navigate("/dashboard");
          } else {
            toast.success(t("signupSuccessPleaseLogin"));
            setSignState("login");
          }
        },
        onError: () => {
          toast.error(t("signupFailed"));
        },
      });
    }
  };

  return (
    <div className="login">
      <div className="login-form">
        <div className="login-title">
          <img src={login_icon} alt="icon" />
          <h1>{t(signState)}</h1>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <input type="text" placeholder={t("name")} {...register("name")} />
          <p className="error">{errors.name?.message}</p>

          <input
            type="password"
            placeholder={t("password")}
            {...register("password")}
          />
          <p className="error">{errors.password?.message}</p>

          {signState === "signup" && (
            <>
              <input
                type="password"
                placeholder={t("repeatPassword")}
                {...register("repeatPassword")}
              />
              <p className="error">{errors.repeatPassword?.message}</p>
            </>
          )}

          <button
            type="submit"
            disabled={loginMutation.isLoading || signupMutation.isLoading}
          >
            {signState === "login"
              ? loginMutation.isLoading
                ? t("loading")
                : t("login")
              : signupMutation.isLoading
              ? t("loading")
              : t("signup")}
          </button>
        </form>

        <div className="form-switch">
          {signState === "login" ? (
            <p onClick={() => setSignState("signup")}>{t("createAccount")}</p>
          ) : (
            <p onClick={() => setSignState("login")}>{t("alreadyAccount")}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Login;
