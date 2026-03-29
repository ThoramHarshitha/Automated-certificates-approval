import { useState, useEffect } from 'react';
import Layout from '../components/Layout';
import Card from '../components/Card';
import Button from '../components/Button';
import Input from '../components/Input';
import Select from '../components/Select';
import Textarea from '../components/Textarea';
import ApplicationsTable from '../components/ApplicationsTable';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import { certificateService } from '../services/certificateService';
import { CERTIFICATE_TYPES } from '../utils/constants';

const StudentDashboard = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    certificateType: '',
    department: '',
  });
  const [error, setError] = useState('');

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const response = await certificateService.getMyApplications();
      if (response.success) {
        setApplications(response.data);
      }
    } catch (err) {
      console.error('Error fetching applications:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const response = await certificateService.apply(formData);
      if (response.success) {
        setFormData({
          title: '',
          description: '',
          certificateType: '',
          department: '',
        });
        setShowForm(false);
        fetchApplications();
      } else {
        setError(response.message || 'Failed to submit application');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'An error occurred. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">My Applications</h1>
            <p className="mt-1 text-sm text-gray-600">View and manage your certificate applications</p>
          </div>
          <Button
            onClick={() => setShowForm(!showForm)}
            variant={showForm ? 'secondary' : 'primary'}
          >
            {showForm ? 'Cancel' : '+ New Application'}
          </Button>
        </div>

        {showForm && (
          <Card className="p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Submit New Application</h2>
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-4">
                {error}
              </div>
            )}
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input
                label="Title"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                placeholder="Enter certificate title"
              />
              <Textarea
                label="Description"
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Enter description (optional)"
                rows={4}
              />
              <Select
                label="Certificate Type"
                name="certificateType"
                value={formData.certificateType}
                onChange={handleChange}
                options={CERTIFICATE_TYPES.map((type) => ({
                  value: type,
                  label: type,
                }))}
                placeholder="Select certificate type"
                required
              />
              <Input
                label="Department"
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
                placeholder="Enter your department"
              />
              <div className="flex justify-end pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  loading={submitting}
                  disabled={submitting}
                >
                  Submit Application
                </Button>
              </div>
            </form>
          </Card>
        )}

        {loading ? (
          <LoadingSpinner size="lg" className="py-12" />
        ) : applications.length === 0 ? (
          <EmptyState message="No applications yet. Create your first application!" />
        ) : (
          <Card className="overflow-hidden shadow-sm">
            <ApplicationsTable applications={applications} />
          </Card>
        )}
      </div>
    </Layout>
  );
};

export default StudentDashboard;

