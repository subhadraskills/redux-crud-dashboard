import { useState } from "react";
import { useDispatch } from "react-redux";
import { addUser } from "../features/users/userSlice";

const UserForm = () => {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const submitHandler = () => {
    dispatch(addUser({ id: Date.now(), name }));
    setName("");
  };

  return (
    <div>
      <input
        value={name}
        onChange={e => setName(e.target.value)}
        placeholder="Enter name"
      />
      <button onClick={submitHandler}>Add</button>
    </div>
  );
};

export default UserForm;
