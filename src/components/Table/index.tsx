import React, { Component } from "react";
import { UserContext } from "../../context/UserContext";
import TableRow from "./TableRow";

class Table extends Component {
  static contextType = UserContext;
  declare context: React.ContextType<typeof UserContext>;

  handleSort = (key: keyof (typeof this.context.users)[0]) => {
    const { sortUsers } = this.context;
    sortUsers(key);
  };

  render() {
    const { users, error } = this.context;

    if (error) return <div style={{ color: "red" }}>{error}</div>;

    return (
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          backgroundColor: "#fff",
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "0 3px 10px rgba(0, 0, 0, 0.08)",
        }}
      >
        <thead>
          <tr style={{ backgroundColor: "#f0f3f7" }}>
            <th style={styles.sortable} onClick={() => this.handleSort("id")}>
              #
            </th>
            <th
              style={styles.sortable}
              onClick={() => this.handleSort("username")}
            >
              Nickname
            </th>
            <th
              style={styles.sortable}
              onClick={() => this.handleSort("email")}
            >
              Email
            </th>
            <th
              style={styles.sortable}
              onClick={() => this.handleSort("phone")}
            >
              Phone
            </th>
            <th
              style={styles.sortable}
              onClick={() => this.handleSort("address")}
            >
              City
            </th>
            <th style={styles.th}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map((user, index) => (
              <TableRow key={user.id} user={user} index={index} />
            ))
          ) : (
            <tr>
              <td colSpan={6} style={{ textAlign: "center", padding: "20px" }}>
                No users found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    );
  }
}

export default Table;

const styles: Record<string, React.CSSProperties> = {
  th: {
    textAlign: "left",
    padding: "14px 12px",
    borderBottom: "2px solid #e1e5eb",
    fontWeight: 600,
    color: "#333",
    fontSize: "15px",
  },
  sortable: {
    textAlign: "left",
    padding: "14px 12px",
    borderBottom: "2px solid #e1e5eb",
    fontWeight: 600,
    color: "#333",
    fontSize: "15px",
    cursor: "pointer",
    userSelect: "none",
  },
};
