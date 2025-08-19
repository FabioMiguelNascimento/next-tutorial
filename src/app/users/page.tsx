import { getUsers, User } from "@/services/users";
import Link from "next/link";

export default async function Users() {
  const users = await getUsers();

  const renderUsers = () => {
    if (!users) return <h2>Sem usuarios</h2>;

    return users.map((user: User) => (
        <li key={user.id}>
            <Link href={`/users/${user.id}`}>* {user.name}</Link>
            <p>{user.email}</p>
            <p>{user.phone}</p>
        </li>
    ));
  };

  return (
    <>
      <h1>Usuarios</h1>
      <ul>{renderUsers()}</ul>
    </>
  );
}
