import { formatDate } from '../utils/formatDate';

const AuditInfo = ({ certificate }) => {
  return (
    <div className="mt-4 pt-4 border-t border-gray-200 space-y-2">
      <h4 className="text-sm font-semibold text-gray-700 mb-3">Audit Information</h4>
      
      {certificate.hodActionBy && (
        <div className="text-sm">
          <span className="font-medium text-gray-600">HOD Approved By:</span>
          <span className="text-gray-900 ml-2">{certificate.hodActionBy}</span>
          {certificate.hodActionAt && (
            <span className="text-gray-500 ml-2">
              ({formatDate(certificate.hodActionAt)})
            </span>
          )}
        </div>
      )}
      
      {certificate.hodRemark && (
        <div className="text-sm">
          <span className="font-medium text-gray-600">HOD Remark:</span>
          <span className="text-gray-700 ml-2">{certificate.hodRemark}</span>
        </div>
      )}
      
      {certificate.adminActionBy && (
        <div className="text-sm">
          <span className="font-medium text-gray-600">Admin Action By:</span>
          <span className="text-gray-900 ml-2">{certificate.adminActionBy}</span>
          {certificate.adminActionAt && (
            <span className="text-gray-500 ml-2">
              ({formatDate(certificate.adminActionAt)})
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default AuditInfo;

