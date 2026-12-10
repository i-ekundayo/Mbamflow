import LeftPanel from "./LeftPanel";
import CreateAccountForm from "./CreateAccountForm";

const CreateAccount = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 h-dvh overflow-hidden">
      <LeftPanel />
      <CreateAccountForm />
    </div>
  );
};

export default CreateAccount;
