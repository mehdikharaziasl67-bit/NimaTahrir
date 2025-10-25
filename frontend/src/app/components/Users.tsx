import { useState, useEffect } from "react";
import useAxiosPrivate from "@/app/hooks/useAxiosPrivate";
import { useRouter } from "next/navigation";

interface User {
  username: string;
}

const Users = () => {
  const [users, setUsers] = useState<User[]>([]);
  const axiosPrivate = useAxiosPrivate();
  const router = useRouter();

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    const getUsers = async () => {
      try {
        const config: any = { signal: controller.signal };
        const response = await axiosPrivate.get<User[]>("/users", config);
        isMounted && setUsers(response.data);
      } catch (err) {
        console.error(err);
        router.replace("/login");
      }
    };

    getUsers();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [axiosPrivate, router]);

  return (
    <article>
      <h2>Users List</h2>
      {users?.length ? (
        <ul>
          {users.map((user, i) => (
            <li key={i}>{user.username}</li>
          ))}
        </ul>
      ) : (
        <p>No users to display</p>
      )}
    </article>
  );
};

export default Users;
