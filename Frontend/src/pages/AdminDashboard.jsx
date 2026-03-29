import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import CertificateCard from '../components/CertificateCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ConfirmDialog from '../components/ConfirmDialog';
import { certificateService } from '../services/certificateService';
import { useAuth } from '../context/AuthContext';

const AdminDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(null);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await certificateService.getAdminPending();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = (id, action) => {
    setShowConfirmDialog({ id, action });
  };

  const handleConfirmAction = async () => {
    if (!showConfirmDialog) return;
    
    const { id, action } = showConfirmDialog;
    
    try {
      setActionLoading(id);
      setMessage({ type: '', text: '' });
      const response = await certificateService.adminAction(id, action);
      if (response.success) {
        setMessage({
          type: 'success',
          text: `Application ${action === 'APPROVE' ? 'approved' : 'rejected'} successfully`,
        });
        setTimeout(() => setMessage({ type: '', text: '' }), 5000);
        fetchApplications();
      }
    } catch (err) {
      setMessage({
        type: 'error',
        text: err.response?.data?.message || 'An error occurred. Please try again.',
      });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } finally {
      setActionLoading(null);
      setShowConfirmDialog(null);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">
            Final approval of HOD-approved certificate applications
          </p>
        </div>

        {message.text && (
          <div
            className={`p-4 rounded-lg ${
              message.type === 'success'
                ? 'bg-green-50 border border-green-200 text-green-800'
                : 'bg-red-50 border border-red-200 text-red-800'
            }`}
          >
            {message.text}
          </div>
        )}

        <ConfirmDialog
          isOpen={!!showConfirmDialog}
          onClose={() => setShowConfirmDialog(null)}
          onConfirm={handleConfirmAction}
          title="Confirm Final Action"
          message={`Are you sure you want to ${showConfirmDialog?.action === 'APPROVE' ? 'approve' : 'reject'} this application? This is the final decision.`}
          confirmText={showConfirmDialog?.action === 'APPROVE' ? 'Final Approve' : 'Reject'}
          variant={showConfirmDialog?.action === 'APPROVE' ? 'success' : 'danger'}
          loading={!!actionLoading}
        />

        {loading ? (
          <LoadingSpinner size="lg" className="py-12" />
        ) : applications.length === 0 ? (
          <EmptyState message="No applications pending final approval." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {applications.map((application) => (
              <CertificateCard
                key={application._id}
                certificate={application}
                onAction={handleAction}
                userRole={user?.role}
              />
            ))}
          </div>
        )}
      </div>
    </Layout>
  );
};

export default AdminDashboard;

