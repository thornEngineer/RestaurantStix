import CustomerLoginFooter from "../components/CustomerLoginFooter";
import CustomerLoginForm from "../components/CustomerLoginForm";

const CustomerLoginPage = () => {
  return (
    <main className="flex min-h-screen w-full items-center justify-center px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-white sm:text-4xl">
            Welcome back
          </h1>

          <p className="mt-3 text-sm text-slate-400 sm:text-base">
            Sign in to continue with Restaurant Stix
          </p>
        </div>

        <CustomerLoginForm />
        <CustomerLoginFooter />
      </section>
    </main>
  );
};

export default CustomerLoginPage;
