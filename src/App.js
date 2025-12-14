import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { fetchUsers } from "./features/users/userSlice";
import UserForm from "./components/UserForm";
import UserTable from "./components/UserTable";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>
      <h2>User Dashboard</h2>
      <UserForm />
      <UserTable />
    </div>
  );
}

export default App;
