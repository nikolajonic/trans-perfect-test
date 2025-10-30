import React, { Component, type ChangeEvent, type FormEvent } from "react";
import type { User } from "../../types/user";
import { UserContext } from "../../context/UserContext";

interface EditUserDetailsProps {
  userDetails: User | null;
  closeEdit: () => void;
}

interface FormValues {
  username: string;
  email: string;
  phone: string;
  city: string;
  website: string;
  company: string;
  address: string;
}

class EditUserDetails extends Component<EditUserDetailsProps, FormValues> {
  static contextType = UserContext;
  declare context: React.ContextType<typeof UserContext>;

  constructor(props: EditUserDetailsProps) {
    super(props);

    this.state = {
      username: props.userDetails?.username || "",
      email: props.userDetails?.email || "",
      phone: props.userDetails?.phone || "",
      city: props.userDetails?.address?.city || "",
      website: props.userDetails?.website || "",
      company: props.userDetails?.company?.name || "",
      address: props.userDetails?.address?.street || "",
    };
  }

  handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<FormValues, keyof FormValues>);
  };

  handleSubmit = (e: FormEvent) => {
    e.preventDefault();

    const { editUser } = this.context;
    const { userDetails, closeEdit } = this.props;

    if (!userDetails) return;

    const updatedUser: User = {
      ...userDetails,
      username: this.state.username,
      email: this.state.email,
      phone: this.state.phone,
      website: this.state.website,
      address: {
        ...userDetails.address,
        city: this.state.city,
        street: this.state.address,
      },
      company: {
        ...userDetails.company,
        name: this.state.company,
      },
    };

    editUser(updatedUser);
    closeEdit();
  };

  render() {
    const { username, email, phone, city, website, company, address } =
      this.state;

    return (
      <td colSpan={6} style={styles.previewCell}>
        <div style={styles.previewBox}>
          <h4 style={styles.title}>Edit User Info</h4>

          <form onSubmit={this.handleSubmit} style={styles.form}>
            {this.renderInput("Name", "username", username)}
            {this.renderInput("Email", "email", email)}
            {this.renderInput("Phone", "phone", phone)}
            {this.renderInput("City", "city", city)}
            {this.renderInput("Website", "website", website)}
            {this.renderInput("Address", "address", address)}
            {this.renderInput("Company", "company", company)}

            <button type="submit" style={styles.button}>
              Save
            </button>
          </form>
        </div>
      </td>
    );
  }

  renderInput(label: string, name: keyof FormValues, value: string) {
    return (
      <div style={styles.inputGroup}>
        <label style={styles.label}>{label}</label>
        <input
          type="text"
          name={name}
          value={value}
          onChange={this.handleChange}
          style={{
            ...styles.input,
            borderColor: "#d1d5db",
          }}
        />
      </div>
    );
  }
}

export default EditUserDetails;

const styles: Record<string, React.CSSProperties> = {
  previewCell: {
    padding: "20px",
    backgroundColor: "#fafafa",
    borderBottom: "1px solid #ddd",
  },
  previewBox: {
    display: "flex",
    flexDirection: "column",
    backgroundColor: "#fff",
    padding: "16px 20px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.05)",
  },
  title: {
    fontSize: "16px",
    fontWeight: 600,
    marginBottom: "8px",
    borderBottom: "1px solid #eee",
    paddingBottom: "6px",
  },
  form: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "12px 20px",
  },
  inputGroup: {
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
  input: {
    padding: "8px 10px",
    borderRadius: "6px",
    border: "1px solid #d1d5db",
    fontSize: "14px",
    outline: "none",
  },
  button: {
    padding: "8px 14px",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    marginTop: "10px",
  },
};
