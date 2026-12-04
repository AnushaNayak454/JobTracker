import React, { useCallback, useEffect, useMemo, useState } from 'react';
import Navbar from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import ApplicationForm from '../components/ApplicationForm';
import StatusFilter from '../components/StatusFilter';
import ApplicationTable from '../components/ApplicationTable';
import EditModal from '../components/EditModal';
import ConfirmModal from '../components/ConfirmModal';
import {
  createApplication,
  deleteApplication,
  fetchApplications,
  getErrorMessage,
  updateApplication,
} from '../services/api';

function Dashboard({ user, onLogout }) {
  const [allApplications, setAllApplications] = useState([]);
  const [displayedApplications, setDisplayedApplications] = useState([]);
  const [selectedStatus, setSelectedStatus] = useState('All');

  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [updatingStatusId, setUpdatingStatusId] = useState(null);

  const [editingApp, setEditingApp] = useState(null);
  const [deletingApp, setDeletingApp] = useState(null);

  const [formError, setFormError] = useState('');
  const [editError, setEditError] = useState('');
  const [banner, setBanner] = useState({ type: '', message: '' });

  const showBanner = useCallback((type, message) => {
    setBanner({ type, message });
  }, []);

  useEffect(() => {
    if (!banner.message) return undefined;
    const timer = setTimeout(() => {
      setBanner({ type: '', message: '' });
    }, 4000);
    return () => clearTimeout(timer);
  }, [banner]);

  const loadApplications = useCallback(async (statusFilter) => {
    setIsLoading(true);
    try {
      if (statusFilter === 'All') {
        const res = await fetchApplications('All');
        const records = res.data || [];
        setAllApplications(records);
        setDisplayedApplications(records);
      } else {
        const [allRes, filteredRes] = await Promise.all([
          fetchApplications('All'),
          fetchApplications(statusFilter),
        ]);
        setAllApplications(allRes.data || []);
        setDisplayedApplications(filteredRes.data || []);
      }
    } catch (error) {
      if (error.response?.status === 401) {
        onLogout();
        return;
      }
      showBanner('error', getErrorMessage(error, 'Failed to load job applications.'));
    } finally {
      setIsLoading(false);
    }
  }, [onLogout, showBanner]);

  useEffect(() => {
    loadApplications(selectedStatus);
  }, [selectedStatus, loadApplications]);

  const counts = useMemo(() => {
    const summary = {
      Total: allApplications.length,
      Applied: 0,
      Interview: 0,
      Selected: 0,
      Rejected: 0,
    };

    for (const app of allApplications) {
      if (Object.prototype.hasOwnProperty.call(summary, app.status)) {
        summary[app.status] += 1;
      }
    }

    return summary;
  }, [allApplications]);

  const handleCreate = async (newApplication) => {
    setIsCreating(true);
    setFormError('');
    try {
      await createApplication(newApplication);
      await loadApplications(selectedStatus);
      showBanner('success', 'Job application saved successfully.');
      return true;
    } catch (error) {
      setFormError(getErrorMessage(error, 'Could not save application.'));
      return false;
    } finally {
      setIsCreating(false);
    }
  };

  const handleEditSave = async (id, updatedValues) => {
    setIsUpdating(true);
    setEditError('');
    try {
      await updateApplication(id, updatedValues);
      setEditingApp(null);
      await loadApplications(selectedStatus);
      showBanner('success', 'Job application updated successfully.');
      return true;
    } catch (error) {
      setEditError(getErrorMessage(error, 'Could not update application.'));
      return false;
    } finally {
      setIsUpdating(false);
    }
  };

  const handleStatusChange = async (id, newStatus) => {
    setUpdatingStatusId(id);
    try {
      await updateApplication(id, { status: newStatus });
      await loadApplications(selectedStatus);
      showBanner('success', `Status updated to "${newStatus}".`);
    } catch (error) {
      showBanner('error', getErrorMessage(error, 'Failed to update status.'));
    } finally {
      setUpdatingStatusId(null);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingApp) return;
    setIsDeleting(true);
    try {
      await deleteApplication(deletingApp._id);
      setDeletingApp(null);
      await loadApplications(selectedStatus);
      showBanner('success', 'Job application deleted successfully.');
    } catch (error) {
      showBanner('error', getErrorMessage(error, 'Failed to delete application.'));
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="app-shell">
      <Navbar totalCount={counts.Total} user={user} onLogout={onLogout} />

      <main className="container main-content">
        {banner.message && (
          <div
            className={`alert ${banner.type === 'error' ? 'alert-error' : 'alert-success'} banner-alert`}
            role="status"
          >
            <span>{banner.message}</span>
            <button
              type="button"
              className="alert-close"
              onClick={() => setBanner({ type: '', message: '' })}
              aria-label="Dismiss notification"
            >
              &times;
            </button>
          </div>
        )}

        <SummaryCards counts={counts} />

        <div className="dashboard-grid">
          <section className="panel form-panel" aria-labelledby="add-app-heading">
            <div className="panel-header">
              <h2 id="add-app-heading" className="panel-title">
                Add Job Application
              </h2>
              <p className="panel-subtitle">Log a new role you applied for</p>
            </div>
            <ApplicationForm
              onSubmit={handleCreate}
              isSubmitting={isCreating}
              serverError={formError}
            />
          </section>

          <section className="panel table-panel" aria-labelledby="applications-heading">
            <div className="panel-header panel-header-inline">
              <div>
                <h2 id="applications-heading" className="panel-title">
                  Applications
                </h2>
                <p className="panel-subtitle">
                  Showing {displayedApplications.length}{' '}
                  {selectedStatus === 'All' ? 'total' : selectedStatus.toLowerCase()} record
                  {displayedApplications.length === 1 ? '' : 's'}
                </p>
              </div>
            </div>

            <StatusFilter
              selectedStatus={selectedStatus}
              onSelectStatus={setSelectedStatus}
              counts={counts}
            />

            <ApplicationTable
              applications={displayedApplications}
              isLoading={isLoading}
              selectedStatus={selectedStatus}
              updatingStatusId={updatingStatusId}
              onStatusChange={handleStatusChange}
              onEdit={(app) => {
                setEditError('');
                setEditingApp(app);
              }}
              onDelete={(app) => setDeletingApp(app)}
            />
          </section>
        </div>
      </main>

      <EditModal
        application={editingApp}
        onClose={() => !isUpdating && setEditingApp(null)}
        onSave={handleEditSave}
        isSubmitting={isUpdating}
        serverError={editError}
      />

      <ConfirmModal
        application={deletingApp}
        onCancel={() => !isDeleting && setDeletingApp(null)}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
      />
    </div>
  );
}

export default Dashboard;
