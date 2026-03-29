import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import Card from '../components/Card';

const steps = [
  {
    title: 'Student submits request',
    description: 'Students apply with title, description, type, and department details.',
  },
  {
    title: 'HOD reviews',
    description: 'Department head approves or rejects with remarks to ensure academic validity.',
  },
  {
    title: 'Admin finalizes',
    description: 'Admin performs final approval, records audit info, and issues the certificate.',
  },
];

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col lg:flex-row items-center gap-10">
          <div className="flex-1 space-y-6">
            <p className="text-primary-600 font-semibold">Automated Certificates Approval System</p>
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight">
              Seamless academic certificate approvals for students, HODs, and admins.
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              Submit, review, and approve certificates with a structured workflow. Built for academic institutions that need transparency, accountability, and speed.
            </p>
            <Button
              variant="primary"
              size="lg"
              className="w-fit"
              onClick={() => navigate('/login')}
            >
              Proceed to Login
            </Button>
          </div>
          <Card className="flex-1 p-8 shadow-lg border border-slate-100 bg-white">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">How it works</h2>
            <p className="text-sm text-gray-600 mb-6">
              A clear, role-based approval pipeline ensures every request is tracked and auditable.
            </p>
            <div className="space-y-5">
              {steps.map((step, idx) => (
                <div key={step.title} className="flex gap-4">
                  <div className="h-10 w-10 rounded-full bg-primary-50 text-primary-700 font-semibold flex items-center justify-center">
                    {idx + 1}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">{step.title}</h3>
                    <p className="text-sm text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </header>

      <section className="bg-white border-t border-slate-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid md:grid-cols-3 gap-6">
          {[
            { title: 'Role-based security', body: 'JWT auth with strict STUDENT, HOD, and ADMIN permissions.' },
            { title: 'Real-time status', body: 'Every application shows live status across all dashboards.' },
            { title: 'Audit ready', body: 'Track who approved and when with clean, export-ready data.' },
          ].map((item) => (
            <Card key={item.title} className="p-6 shadow-sm border border-slate-100">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

