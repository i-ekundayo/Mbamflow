import LeftPanel from "./LeftPanel";
import LoginForm from "./LoginForm";

const Login = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-dvh">
      <LeftPanel />
      <LoginForm />
    </div>
  );
};

export default Login;
