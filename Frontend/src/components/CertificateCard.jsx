import Card from './Card';
import AuditInfo from './AuditInfo';
import { STATUS_COLORS } from '../utils/constants';
import { formatDate } from '../utils/formatDate';

const CertificateCard = ({ certificate, onAction, userRole }) => {
  const getStatusBadge = (status) => {
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
        STATUS_COLORS[status] || 'bg-gray-100 text-gray-800'
      }`}>
        {status.replace('_', ' ')}
      </span>
    );
  };

  return (
    <Card className="p-6 hover:shadow-lg transition-shadow bg-white">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{certificate.title}</h3>
          {getStatusBadge(certificate.status)}
        </div>
      </div>
      
      {certificate.description && (
        <p className="text-gray-600 mb-4">{certificate.description}</p>
      )}
      
      <div className="space-y-2 text-sm text-gray-500 mb-4">
        <div>
          <span className="font-medium">Type:</span> {certificate.certificateType}
        </div>
        {certificate.department && (
          <div>
            <span className="font-medium">Department:</span> {certificate.department}
          </div>
        )}
        <div>
          <span className="font-medium">Created:</span> {formatDate(certificate.createdAt)}
        </div>
        {certificate.hodRemark && (
          <div>
            <span className="font-medium">HOD Remark:</span> {certificate.hodRemark}
          </div>
        )}
        {certificate.hodActionAt && (
          <div>
            <span className="font-medium">HOD Action At:</span> {formatDate(certificate.hodActionAt)}
          </div>
        )}
        {certificate.adminActionAt && (
          <div>
            <span className="font-medium">Admin Action At:</span> {formatDate(certificate.adminActionAt)}
          </div>
        )}
      </div>

      {(certificate.hodActionBy || certificate.adminActionBy) && (
        <AuditInfo certificate={certificate} />
      )}

      {onAction && certificate.status === 'PENDING' && (userRole === 'HOD' || userRole === 'ADMIN') && (
        <div className="flex space-x-2 pt-4 border-t border-gray-200">
          <button
            onClick={() => onAction(certificate._id, 'APPROVE')}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            Approve
          </button>
          <button
            onClick={() => onAction(certificate._id, 'REJECT')}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Reject
          </button>
        </div>
      )}

      {onAction && certificate.status === 'HOD_APPROVED' && userRole === 'ADMIN' && (
        <div className="flex space-x-2 pt-4 border-t border-gray-200">
          <button
            onClick={() => onAction(certificate._id, 'APPROVE')}
            className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
          >
            Final Approve
          </button>
          <button
            onClick={() => onAction(certificate._id, 'REJECT')}
            className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
          >
            Reject
          </button>
        </div>
      )}
    </Card>
  );
};

export default CertificateCard;

