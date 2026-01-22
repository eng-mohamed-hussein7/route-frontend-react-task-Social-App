import SignupForm from "../../components/AuthComponents/SignupForm/SignupForm";
import AuthHero from "../../components/AuthComponents/AuthHero/AuthHero";

export default function Signup() {
  return (
    <>
      <main>
        <div className="grid lg:grid-cols-2">
          <AuthHero />
          <SignupForm />
        </div>
      </main>
    </>
  );
}
