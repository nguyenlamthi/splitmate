import { useCallback, useEffect, useState, type FormEvent } from 'react';
import {
  createGroup,
  deleteGroup,
  listGroups,
  updateGroup,
} from '../api/groups';
import type { Group } from '../types/group';
import { formatDate } from '../utils/formatDate';
import '../styles/groups.css';

const MAX_NAME_LENGTH = 80;

function validateGroupName(rawName: string): string | null {
  const trimmed = rawName.trim();
  if (trimmed.length === 0) {
    return 'Tên nhóm không được để trống';
  }
  if (trimmed.length > MAX_NAME_LENGTH) {
    return 'Tên nhóm không được vượt quá 80 ký tự';
  }
  return null;
}

export function GroupsPage() {
  const [groups, setGroups] = useState<Group[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [newName, setNewName] = useState<string>('');
  const [createError, setCreateError] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState<boolean>(false);

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState<string>('');
  const [editError, setEditError] = useState<string | null>(null);
  const [savingId, setSavingId] = useState<string | null>(null);

  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  const fetchGroups = useCallback(async () => {
    setIsLoading(true);
    setLoadError(null);
    try {
      const data = await listGroups();
      setGroups(data);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Không thể tải danh sách nhóm.';
      setLoadError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchGroups();
  }, [fetchGroups]);

  async function handleCreateSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setCreateError(null);
    setActionError(null);

    const validationError = validateGroupName(newName);
    if (validationError) {
      setCreateError(validationError);
      return;
    }

    setIsCreating(true);
    try {
      const created = await createGroup(newName.trim());
      setGroups((prev) => [created, ...prev]);
      setNewName('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Không thể tạo nhóm mới.';
      setCreateError(message);
    } finally {
      setIsCreating(false);
    }
  }

  function startEditing(group: Group) {
    setConfirmDeleteId(null);
    setActionError(null);
    setEditError(null);
    setEditingId(group.id);
    setEditingName(group.name);
  }

  function cancelEditing() {
    setEditingId(null);
    setEditingName('');
    setEditError(null);
  }

  async function handleRenameSubmit(
    event: FormEvent<HTMLFormElement>,
    groupId: string,
  ) {
    event.preventDefault();
    setEditError(null);

    const validationError = validateGroupName(editingName);
    if (validationError) {
      setEditError(validationError);
      return;
    }

    setSavingId(groupId);
    try {
      const updated = await updateGroup(groupId, editingName.trim());
      setGroups((prev) =>
        prev.map((item) => (item.id === groupId ? updated : item)),
      );
      setEditingId(null);
      setEditingName('');
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Không thể đổi tên nhóm.';
      setEditError(message);
    } finally {
      setSavingId(null);
    }
  }

  function startDeleteConfirm(groupId: string) {
    setEditingId(null);
    setEditError(null);
    setActionError(null);
    setConfirmDeleteId(groupId);
  }

  async function handleConfirmDelete(groupId: string) {
    setActionError(null);
    setDeletingId(groupId);
    try {
      await deleteGroup(groupId);
      setGroups((prev) => prev.filter((item) => item.id !== groupId));
      setConfirmDeleteId(null);
    } catch (err) {
      const message =
        err instanceof Error ? err.message : 'Không thể xóa nhóm.';
      setActionError(message);
    } finally {
      setDeletingId(null);
    }
  }

  const trimmedNewLength = newName.trim().length;

  return (
    <div className="page-shell">
      <header className="page-header">
        <div className="brand-badge">M1 · Quản lý nhóm</div>
        <h1 className="page-title">SplitMate</h1>
        <p className="page-subtitle">
          Tạo và quản lý các nhóm chi tiêu cho chuyến đi của bạn
        </p>
      </header>

      <main className="page-main">
        <section className="card create-card" aria-labelledby="create-heading">
          <h2 id="create-heading" className="section-title">
            Tạo nhóm mới
          </h2>
          <form className="create-form" onSubmit={handleCreateSubmit} noValidate>
            <div className="field-header">
              <label htmlFor="new-group-name" className="field-label">
                Tên nhóm chuyến đi
              </label>
              <span
                className={`char-counter ${trimmedNewLength > MAX_NAME_LENGTH ? 'char-counter-error' : ''}`}
              >
                {trimmedNewLength}/{MAX_NAME_LENGTH}
              </span>
            </div>
            <div className="create-input-row">
              <input
                id="new-group-name"
                type="text"
                className="text-input"
                placeholder="Ví dụ: Đà Lạt 3N2Đ"
                value={newName}
                onChange={(e) => {
                  setNewName(e.target.value);
                  if (createError) {
                    setCreateError(null);
                  }
                }}
                disabled={isCreating}
              />
              <button
                type="submit"
                className="btn btn-primary"
                disabled={isCreating}
              >
                {isCreating ? 'Đang tạo...' : 'Tạo nhóm'}
              </button>
            </div>
            {createError && (
              <p className="error-banner" role="alert">
                {createError}
              </p>
            )}
          </form>
        </section>

        <section className="list-section" aria-labelledby="groups-heading">
          <div className="list-header">
            <h2 id="groups-heading" className="section-title">
              Danh sách nhóm
            </h2>
            <span className="count-pill">{groups.length} nhóm</span>
          </div>

          {actionError && (
            <p className="error-banner" role="alert">
              {actionError}
            </p>
          )}

          {isLoading ? (
            <div className="card state-card">
              <p className="state-text">Đang tải danh sách nhóm...</p>
            </div>
          ) : loadError ? (
            <div className="card state-card">
              <p className="error-banner" role="alert">
                {loadError}
              </p>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => void fetchGroups()}
              >
                Thử lại
              </button>
            </div>
          ) : groups.length === 0 ? (
            <div className="card state-card">
              <p className="state-text">
                Chưa có nhóm nào. Hãy tạo nhóm đầu tiên cho chuyến đi của bạn!
              </p>
            </div>
          ) : (
            <ul className="group-list">
              {groups.map((group) => {
                const isEditing = editingId === group.id;
                const isConfirmingDelete = confirmDeleteId === group.id;
                const isSaving = savingId === group.id;
                const isDeleting = deletingId === group.id;

                return (
                  <li key={group.id} className="card group-card">
                    {isEditing ? (
                      <form
                        className="edit-form"
                        onSubmit={(e) => void handleRenameSubmit(e, group.id)}
                        noValidate
                      >
                        <div className="field-header">
                          <label
                            htmlFor={`edit-name-${group.id}`}
                            className="field-label"
                          >
                            Đổi tên nhóm
                          </label>
                          <span
                            className={`char-counter ${editingName.trim().length > MAX_NAME_LENGTH ? 'char-counter-error' : ''}`}
                          >
                            {editingName.trim().length}/{MAX_NAME_LENGTH}
                          </span>
                        </div>
                        <input
                          id={`edit-name-${group.id}`}
                          type="text"
                          className="text-input"
                          value={editingName}
                          onChange={(e) => {
                            setEditingName(e.target.value);
                            if (editError) {
                              setEditError(null);
                            }
                          }}
                          disabled={isSaving}
                          autoFocus
                        />
                        {editError && (
                          <p className="error-banner" role="alert">
                            {editError}
                          </p>
                        )}
                        <div className="card-actions">
                          <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isSaving}
                          >
                            {isSaving ? 'Đang lưu...' : 'Lưu'}
                          </button>
                          <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={cancelEditing}
                            disabled={isSaving}
                          >
                            Hủy
                          </button>
                        </div>
                      </form>
                    ) : (
                      <>
                        <div className="group-card-body">
                          <h3 className="group-name">{group.name}</h3>
                          <div className="group-meta">
                            <span className="meta-item">
                              Mã mời:{' '}
                              <code className="invite-code">
                                {group.inviteCode}
                              </code>
                            </span>
                            <span className="meta-item">
                              Ngày tạo: {formatDate(group.createdAt)}
                            </span>
                          </div>
                        </div>

                        {isConfirmingDelete ? (
                          <div className="delete-confirm-box">
                            <p className="delete-confirm-text">
                              Bạn có chắc muốn xóa nhóm này?
                            </p>
                            <div className="card-actions">
                              <button
                                type="button"
                                className="btn btn-danger"
                                onClick={() => void handleConfirmDelete(group.id)}
                                disabled={isDeleting}
                              >
                                {isDeleting ? 'Đang xóa...' : 'Xác nhận xóa'}
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => setConfirmDeleteId(null)}
                                disabled={isDeleting}
                              >
                                Hủy
                              </button>
                            </div>
                          </div>
                        ) : (
                          <div className="card-actions">
                            <button
                              type="button"
                              className="btn btn-secondary"
                              onClick={() => startEditing(group)}
                            >
                              Đổi tên
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger-outline"
                              onClick={() => startDeleteConfirm(group.id)}
                            >
                              Xóa
                            </button>
                          </div>
                        )}
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
        </section>
      </main>
    </div>
  );
}
