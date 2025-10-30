import React, { Component, createContext } from "react";
import type { User } from "../types/user";
import UserApiService from "../services/user.service";

interface UserContextType {
  users: User[];
  loading: boolean;
  error: string | null;
  editUser: (updatedUser: User) => void;
  deleteUser: (id: number) => void;
  sortUsers: (key: keyof User) => void;
  filterUsers: (searchString: string) => void;
  sortOrder: "asc" | "desc";
  sortKey: keyof User | null;
}

interface UserProviderState {
  users: User[];
  allUsers: User[];
  loading: boolean;
  error: string | null;
  sortKey: keyof User | null;
  sortOrder: "asc" | "desc";
}

export const UserContext = createContext<UserContextType>({
  users: [],
  loading: false,
  error: null,
  editUser: () => {},
  deleteUser: () => {},
  sortUsers: () => {},
  filterUsers: () => {},
  sortOrder: "asc",
  sortKey: null,
});

export class UserProvider extends Component<
  React.PropsWithChildren,
  UserProviderState
> {
  state: UserProviderState = {
    users: [],
    allUsers: [],
    loading: true,
    error: null,
    sortKey: null,
    sortOrder: "asc",
  };

  componentDidMount() {
    this.fetchUsers();
  }

  fetchUsers = () => {
    this.setState({ loading: true, error: null });

    UserApiService.getAllUsers()
      .then((users) => {
        this.setState({ users, allUsers: users, loading: false });
      })
      .catch((err: Error) => {
        this.setState({ error: err.message, loading: false });
      });
  };

  editUser = (updatedUser: User) => {
    this.setState((prev) => {
      const updatedList = prev.users.map((user) =>
        user.id === updatedUser.id
          ? {
              ...user,
              ...updatedUser,
              address: {
                ...user.address,
                ...updatedUser.address,
              },
              company: {
                ...user.company,
                ...updatedUser.company,
              },
            }
          : user
      );
      return { users: updatedList, allUsers: updatedList };
    });
  };

  deleteUser = (id: number) => {
    this.setState((prev) => ({
      users: prev.users.filter((user) => user.id !== id),
      allUsers: prev.allUsers.filter((user) => user.id !== id),
    }));
  };

  sortUsers = (key: keyof User) => {
    this.setState((prev) => {
      const nextOrder =
        prev.sortKey === key && prev.sortOrder === "asc" ? "desc" : "asc";
      if (key === "address") {
        const sortedAddress = [...prev.users].sort((a, b) => {
          const value = String(a.address?.city ?? "").toLowerCase();
          const value2 = String(b.address?.city ?? "").toLowerCase();
          return nextOrder === "asc"
            ? value.localeCompare(value2)
            : value2.localeCompare(value);
        });
        return { users: sortedAddress, sortKey: key, sortOrder: nextOrder };
      }
      if (key === "id") {
        const sortedId = [...prev.users].sort((value, value2) => {
          return nextOrder === "asc"
            ? value.id - value2.id
            : value2.id - value.id;
        });
        return { users: sortedId, sortKey: key, sortOrder: nextOrder };
      }
      const sorted = [...prev.users].sort((a, b) => {
        const value = String(a[key] ?? "").toLowerCase();
        const value2 = String(b[key] ?? "").toLowerCase();
        return nextOrder === "asc"
          ? value.localeCompare(value2)
          : value2.localeCompare(value);
      });
      return { users: sorted, sortKey: key, sortOrder: nextOrder };
    });
  };

  filterUsers = (searchString: string) => {
    this.setState((prev) => {
      if (!searchString.trim()) return { users: prev.allUsers };
      const filteredUsers = prev.allUsers.filter(
        (user) =>
          user.username.toLowerCase().includes(searchString.toLowerCase()) ||
          user.email.toLowerCase().includes(searchString.toLowerCase())
      );
      return { users: filteredUsers };
    });
  };

  render() {
    const { users, loading, error, sortKey, sortOrder } = this.state;

    return (
      <UserContext.Provider
        value={{
          users,
          loading,
          error,
          editUser: this.editUser,
          deleteUser: this.deleteUser,
          sortUsers: this.sortUsers,
          filterUsers: this.filterUsers,
          sortKey,
          sortOrder,
        }}
      >
        {this.props.children}
      </UserContext.Provider>
    );
  }
}
