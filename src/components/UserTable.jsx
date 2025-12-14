import { useDispatch, useSelector } from "react-redux";
import { deleteUser } from "../features/users/userSlice";

const UserTable = () => {
  const { list, loading, error } = useSelector(state => state.users);
  const dispatch = useDispatch();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <table border="1">
      <thead>
        <tr>
          <th>Name</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {list.map(u => (
          <tr key={u.id}>
            <td>{u.name}</td>
            <td>
              <button onClick={() => dispatch(deleteUser(u.id))}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default UserTable;
