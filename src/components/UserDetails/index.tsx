import { Component } from "react";
import type { User } from "../../types/user";
import EditUserDetails from "./edit_user_details";

interface UserDetailsProps {
  userDetails: User | null;
  loading: boolean;
  editMode?: boolean;
  closeEdit: () => void;
}

class UserDetails extends Component<UserDetailsProps> {
  render() {
    const { userDetails, loading, editMode, closeEdit } = this.props;

    if (loading) return <div>Loading...</div>;

    return (
      <tr>
        {editMode ? (
          <EditUserDetails userDetails={userDetails} closeEdit={closeEdit} />
        ) : (
          <td colSpan={6} style={styles.previewCell}>
            {userDetails && (
              <div style={styles.previewBox}>
                <h4 style={styles.title}>User Information</h4>

                <div style={styles.grid}>
                  <div style={styles.item}>
                    <span style={styles.label}>Name</span>
                    <span style={styles.value}>
                      {userDetails.username ?? "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>Email</span>
                    <span style={styles.value}>
                      {userDetails.email ?? "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>Phone</span>
                    <span style={styles.value}>
                      {userDetails.phone ?? "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>City</span>
                    <span style={styles.value}>
                      {userDetails.address?.city ?? "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>Website</span>
                    <span style={styles.value}>
                      {userDetails.website ?? "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>Address</span>
                    <span style={styles.value}>
                      {userDetails.address
                        ? `${userDetails.address.city ?? ""}, ${
                            userDetails.address.street ?? ""
                          }, ${userDetails.address.suite ?? ""}`
                        : "N/A"}
                    </span>
                  </div>

                  <div style={styles.item}>
                    <span style={styles.label}>Company</span>
                    <span style={styles.value}>
                      {userDetails.company?.name ?? "N/A"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </td>
        )}
      </tr>
    );
  }
}

export default UserDetails;

const styles: Record<string, React.CSSProperties> = {
  previewCell: {
    padding: "20px",
    backgroundColor: "#fafafa",
    borderBottom: "1px solid #ddd",
  },
  previewBox: {
    display: "flex",
    flexDirection: "column",
    gap: "12px",
    backgroundColor: "#fff",
    padding: "16px 20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
  title: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "4px",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px 20px",
  },
  item: {
    display: "flex",
    flexDirection: "column",
  },
  label: {
    fontSize: "12px",
    color: "#777",
    marginBottom: "3px",
    textTransform: "uppercase",
    letterSpacing: "0.4px",
  },
  value: {
    fontSize: "14px",
    color: "#222",
    fontWeight: 500,
  },
};
