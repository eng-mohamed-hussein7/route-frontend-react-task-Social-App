import AuthHero from "../../components/AuthComponents/AuthHero/AuthHero";
import LoginForm from "../../components/AuthComponents/LoginForm/LoginForm";

export default function Login() {
  return (
    <>
      <main>
        <div className="grid lg:grid-cols-2">
          <AuthHero />
          <LoginForm />
        </div>
      </main>
    </>
  );
}
