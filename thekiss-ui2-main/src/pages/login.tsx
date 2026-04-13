import LoginView from "@/components/templates/modals/login-view";

interface Props {}

const LoginPage: React.FC<Props> = () => {
  return (
    <div className="relative pb-10 pt-5 md:pt-12">
      <div className="container overflow-hidden">
        <LoginView fromPage />
      </div>
    </div>
  );
};

export default LoginPage;
