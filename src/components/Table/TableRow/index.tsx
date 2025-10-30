import { Component } from "react";
import type { User } from "../../../types/user";
import { UserContext } from "../../../context/UserContext";
import DeleteSVG from "../../../assets/svgs/delete";
import EditSVG from "../../../assets/svgs/edit";
import UserDetails from "../../UserDetails";

interface TableRowProps {
  user: User;
  index: number;
}

interface TableRowState {
  fullPreview: boolean;
  editMode: boolean;
}

class TableRow extends Component<TableRowProps, TableRowState> {
  static contextType = UserContext;
  declare context: React.ContextType<typeof UserContext>;

  state: TableRowState = {
    fullPreview: false,
    editMode: false,
  };

  handleToggle = () => {
    this.setState((state) => ({
      fullPreview: !state.fullPreview,
      editMode: false,
    }));
  };

  handleEdit = (e: React.MouseEvent) => {
    e.stopPropagation();
    this.setState(() => ({
      fullPreview: true,
      editMode: !this.state.editMode,
    }));
  };

  handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    this.context.deleteUser(this.props.user.id);
  };

  render() {
    const { user, index } = this.props;
    const { fullPreview, editMode } = this.state;

    return (
      <>
        <tr
          style={{
            cursor: "pointer",
            backgroundColor: index % 2 === 0 ? "#fff" : "#f8f9fc",
          }}
          onClick={this.handleToggle}
        >
          <td style={styles.td}>{user.id}</td>
          <td style={styles.td}>{user.username}</td>
          <td style={styles.td}>{user.email}</td>
          <td style={styles.td}>{user.phone}</td>
          <td style={styles.td}>{user.address?.city ?? "N/A"}</td>
          <td style={styles.td}>
            <div style={styles.iconContainer}>
              <div onClick={this.handleEdit}>
                <EditSVG />
              </div>
              <div onClick={this.handleDelete}>
                <DeleteSVG />
              </div>
            </div>
          </td>
        </tr>

        {fullPreview && (
          <UserDetails
            userDetails={user}
            loading={false}
            editMode={editMode}
            closeEdit={() =>
              this.setState(() => ({
                fullPreview: true,
                editMode: false,
              }))
            }
          />
        )}
      </>
    );
  }
}

export default TableRow;

const styles: Record<string, React.CSSProperties> = {
  td: {
    padding: "12px 14px",
    borderBottom: "1px solid #e0e0e0",
    color: "#444",
    fontSize: "14px",
  },
  iconContainer: {
    display: "flex",
    gap: "10px",
    alignItems: "center",
    cursor: "pointer",
  },
};
