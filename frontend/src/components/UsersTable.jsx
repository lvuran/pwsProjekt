const ROLE_LABELS = {
  ROLE_USER: "Korisnik",
  ROLE_HUMANITARIAN: "Humanitarna organizacija",
  ROLE_EDITOR: "Urednik",
  ROLE_ADMIN: "Administrator",
};

const UsersTable = ({ data, currentUserId, busyId, onRoleChange, onDelete }) => {
  return (
    <div className="table-responsive">
      <table className="table table-striped table-hover align-middle">
        <thead>
          <tr>
            <th>Korisničko ime</th>
            <th>Uloga</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {data.map((u) => {
            const isMe = u.id === currentUserId;
            return (
              <tr key={u.id}>
                <td>{u.username}</td>
                <td>
                  <select
                    className="form-select form-select-sm w-auto"
                    value={u.role}
                    onChange={(e) => onRoleChange(u.id, e.target.value)}
                    disabled={isMe || busyId === u.id}
                  >
                    {Object.keys(ROLE_LABELS).map((role) => (
                      <option key={role} value={role}>{ROLE_LABELS[role]}</option>
                    ))}
                  </select>
                </td>
                <td className="text-end">
                  <button
                    className="btn btn-sm btn-danger"
                    onClick={() => onDelete(u.id, u.username)}
                    disabled={isMe || busyId === u.id}
                  >
                    Obriši
                  </button>
                </td>
              </tr>
            );
          })}
          {data.length === 0 && (
            <tr>
              <td colSpan="3" className="text-center text-muted">Nema korisnika.</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default UsersTable;