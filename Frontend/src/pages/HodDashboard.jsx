import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import CertificateCard from '../components/CertificateCard';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import Card from '../components/Card';
import Textarea from '../components/Textarea';
import Button from '../components/Button';
import ConfirmDialog from '../components/ConfirmDialog';
import { certificateService } from '../services/certificateService';
import { useAuth } from '../context/AuthContext';

const HodDashboard = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);
  const [showRemarkModal, setShowRemarkModal] = useState(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(null);
  const [remark, setRemark] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await certificateService.getHodPending();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    // Show confirmation dialog first
    setShowConfirmDialog({ id, action });
  };

  const handleConfirmAction = () => {
    if (!showConfirmDialog) return;
    
    const { id, action } = showConfirmDialog;
    
    if (action === 'REJECT') {
      setShowConfirmDialog(null);
      setShowRemarkModal({ id, action });
      return;
    }
    
    // For APPROVE, proceed directly
    performAction(id, action, '');
    setShowConfirmDialog(null);
  };

  const performAction = async (id, action, remarkText) => {
    try {
      setActionLoading(id);
      setMessage({ type: '', text: '' });
      const response = await certificateService.hodAction(id, action, remarkText);
      if (response.success) {
        setShowRemarkModal(null);
        setRemark('');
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
    }
  };

  const handleRemarkSubmit = async () => {
    if (showRemarkModal) {
      await performAction(showRemarkModal.id, showRemarkModal.action, remark);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Pending Applications</h1>
          <p className="mt-2 text-sm text-gray-600">
            Review and approve/reject certificate applications from your department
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

        {loading ? (
          <LoadingSpinner size="lg" className="py-12" />
        ) : applications.length === 0 ? (
          <EmptyState message="No pending applications at the moment." />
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

        <ConfirmDialog
          isOpen={!!showConfirmDialog}
          onClose={() => setShowConfirmDialog(null)}
          onConfirm={handleConfirmAction}
          title="Confirm Action"
          message={`Are you sure you want to ${showConfirmDialog?.action === 'APPROVE' ? 'approve' : 'reject'} this application?`}
          confirmText={showConfirmDialog?.action === 'APPROVE' ? 'Approve' : 'Reject'}
          variant={showConfirmDialog?.action === 'APPROVE' ? 'success' : 'danger'}
        />

        {showRemarkModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <Card className="p-6 max-w-md w-full shadow-xl">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Add Remark (Optional)</h2>
              <Textarea
                label="Remark"
                name="remark"
                value={remark}
                onChange={(e) => setRemark(e.target.value)}
                placeholder="Enter your remark (optional)"
                rows={4}
              />
              <div className="flex space-x-3 mt-6 justify-end">
                <Button
                  variant="secondary"
                  onClick={() => {
                    setShowRemarkModal(null);
                    setRemark('');
                  }}
                  disabled={actionLoading === showRemarkModal.id}
                >
                  Cancel
                </Button>
                <Button
                  variant="danger"
                  onClick={handleRemarkSubmit}
                  loading={actionLoading === showRemarkModal.id}
                  disabled={actionLoading === showRemarkModal.id}
                >
                  Reject Application
                </Button>
              </div>
            </Card>
          </div>
        )}
      </div>
    </Layout>
  );
};

export default HodDashboard;

