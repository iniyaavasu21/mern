
import { useState, useEffect } from "react";
import "./AdminManagement.css";

const API_URL = "http://localhost:5001/api/admins";

function AdminManagement() {
  const [admins, setAdmins] = useState([]);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [photo, setPhoto] = useState(null);
  const [photoPreview, setPhotoPreview] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  const [loading, setLoading] = useState(false);
  const [fileKey, setFileKey] = useState(0);

  // =================================
  // PHOTO PREVIEW
  // =================================

  useEffect(() => {
    if (!photo) {
      setPhotoPreview("");
      return;
    }

    const imageURL = URL.createObjectURL(photo);
    setPhotoPreview(imageURL);

    return () => URL.revokeObjectURL(imageURL);
  }, [photo]);

  // =================================
  // GET ADMINS FROM MONGODB
  // =================================

  const fetchAdmins = async () => {
    try {
      const response = await fetch(API_URL);

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      setAdmins(data);

    } catch (error) {
      console.error("Fetch error:", error);
      alert("Unable to fetch admins from backend");
    }
  };

  useEffect(() => {
    fetchAdmins();
  }, []);

  // =================================
  // RESET FORM
  // =================================

  const resetForm = () => {
    setName("");
    setEmail("");
    setPassword("");
    setPhoto(null);
    setEditingId(null);
    setFileKey((prev) => prev + 1);
  };

  // =================================
  // CREATE AND UPDATE ADMIN
  // =================================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter name and email");
      return;
    }

    if (!editingId && !password) {
      alert("Please enter password");
      return;
    }

    if (password && password.length < 8) {
      alert("Password must contain at least 8 characters");
      return;
    }

    if (!editingId && !photo) {
      alert("Please select a profile photo");
      return;
    }

    const formData = new FormData();

    formData.append("name", name.trim());
    formData.append("email", email.trim());

    if (password) {
      formData.append("password", password);
    }

    if (photo) {
      formData.append("file", photo);
    }

    try {
      setLoading(true);

      const url = editingId
        ? `${API_URL}/${editingId}`
        : API_URL;

      const method = editingId ? "PUT" : "POST";

      const response = await fetch(url, {
        method,
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Operation failed");
      }

      alert(data.message);

      resetForm();

      await fetchAdmins();

    } catch (error) {
      console.error("Submit error:", error);
      alert(error.message);

    } finally {
      setLoading(false);
    }
  };

  // =================================
  // EDIT ADMIN
  // =================================

  const handleEdit = (admin) => {
    setEditingId(admin._id);
    setName(admin.name || "");
    setEmail(admin.email);
    setPassword("");
    setPhoto(null);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =================================
  // DELETE ADMIN
  // =================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this admin?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message);
      }

      alert(data.message);

      if (editingId === id) {
        resetForm();
      }

      await fetchAdmins();

    } catch (error) {
      console.error("Delete error:", error);
      alert(error.message);
    }
  };

  // =================================
  // SEARCH
  // =================================

  const filteredAdmins = admins.filter((admin) =>
    `${admin.name || ""} ${admin.email}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  // =================================
  // FRONTEND DESIGN
  // =================================

  return (
    <div className="admin-dashboard">

      {/* SIDEBAR */}

      <aside className="sidebar">

        <div className="brand">
          <div className="brand-icon">✦</div>
          <h2>AdminPanel</h2>
        </div>

        <div className="sidebar-menu">

          <div className="menu-item">
            <span>▦</span> Dashboard
          </div>

          <div className="menu-item active">
            <span>♙</span> Admin Management
          </div>

        </div>

        <div className="sidebar-bottom">
          <div className="profile-icon">A</div>

          <div>
            <h4>Administrator</h4>
            <p>Management Panel</p>
          </div>
        </div>

      </aside>

      {/* MAIN CONTENT */}

      <main className="main-content">

        <header className="topbar">

          <div>
            <h1>Admin Management</h1>
            <p>Manage administrator accounts</p>
          </div>

          <span className="topbar-badge">
            Admin Portal
          </span>

        </header>

        {/* STATISTICS */}

        <div className="stats-grid">

          <div className="stat-card">

            <div className="stat-icon blue">♙</div>

            <div>
              <p>Total Admins</p>
              <h2>{admins.length}</h2>
            </div>

          </div>

          <div className="stat-card">

            <div className="stat-icon purple">▦</div>

            <div>
              <p>Management</p>
              <h2>CRUD</h2>
            </div>

          </div>

        </div>

        {/* ADD / EDIT FORM */}

        <section className="form-card">

          <div className="section-heading">

            <div>
              <h2>
                {editingId ? "Edit Admin" : "Add New Admin"}
              </h2>

              <p>
                {editingId
                  ? "Update administrator details"
                  : "Create a new administrator account"}
              </p>
            </div>

          </div>

          <form
            onSubmit={handleSubmit}
            className="admin-form"
          >

            {/* NAME */}

            <div className="input-group">

              <label>Name</label>

              <input
                type="text"
                placeholder="Enter admin name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />

            </div>

            {/* EMAIL */}

            <div className="input-group">

              <label>Email Address</label>

              <input
                type="email"
                placeholder="Enter admin email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                maxLength={100}
                required
              />

            </div>

            {/* PASSWORD */}

            <div className="input-group">

              <label>
                Password

                {editingId && (
                  <span className="optional-label">
                    (Leave blank to keep unchanged)
                  </span>
                )}

              </label>

              <input
                type="password"
                placeholder={
                  editingId
                    ? "Enter new password (optional)"
                    : "Enter password"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                minLength={8}
                maxLength={100}
                required={!editingId}
              />

            </div>

            {/* PHOTO UPLOAD */}

            <div className="input-group">

              <label>Profile Photo</label>

              <input
                key={fileKey}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const selectedFile = e.target.files[0];

                  if (selectedFile) {
                    if (selectedFile.size > 5 * 1024 * 1024) {
                      alert("Image must be smaller than 5MB");
                      e.target.value = "";
                      setPhoto(null);
                      return;
                    }

                    setPhoto(selectedFile);
                  }
                }}
                required={!editingId}
              />

              {photoPreview && (
                <div className="photo-preview">

                  <img
                    src={photoPreview}
                    alt="Selected profile"
                  />

                  <span>{photo.name}</span>

                </div>
              )}

              {editingId && !photo && (
                <p className="optional-label">
                  Leave empty to keep the existing photo.
                </p>
              )}

            </div>

            {/* BUTTONS */}

            <div className="form-buttons">

              <button
                type="submit"
                className="primary-btn"
                disabled={loading}
              >
                {loading
                  ? "Please wait..."
                  : editingId
                    ? "Update Admin"
                    : "Add Admin"}
              </button>

              {editingId && (
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={resetForm}
                  disabled={loading}
                >
                  Cancel
                </button>
              )}

            </div>

          </form>

        </section>

        {/* ADMIN TABLE */}

        <section className="table-card">

          <div className="table-heading">

            <div>
              <h2>Admin List</h2>
              <p>View and manage all administrators</p>
            </div>

            <input
              className="search-input"
              type="text"
              placeholder="Search admin..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />

          </div>

          <div className="table-wrapper">

            <table>

              <thead>
                <tr>
                  <th>ID</th>
                  <th>Photo</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Account</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {filteredAdmins.length > 0 ? (

                  filteredAdmins.map((admin, index) => (

                    <tr key={admin._id}>

                      <td>{index + 1}</td>

                      {/* PHOTO */}

                      <td>
                        <img
                          src={admin.imageUrl}
                          alt={admin.name}
                          className="admin-photo"
                        />
                      </td>

                      <td className="email-cell">
                        {admin.name}
                      </td>

                      <td className="email-cell">
                        {admin.email}
                      </td>

                      <td>
                        <span className="status-badge">
                          Active
                        </span>
                      </td>

                      <td>

                        <div className="action-buttons">

                          <button
                            className="edit-btn"
                            onClick={() => handleEdit(admin)}
                          >
                            Edit
                          </button>

                          <button
                            className="delete-btn"
                            onClick={() => handleDelete(admin._id)}
                          >
                            Delete
                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="6" className="empty-message">
                      No admins found
                    </td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminManagement;
