import CustomerRegisterFooter from "../components/CustomerRegisterFooter";
import CustomerRegisterForm from "../components/CustomerRegisterForm";

const CustomerRegisterPage = () => {
  return (
    <main className="w-full flex min-h-screen items-center justify-center px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <section className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-5 shadow-2xl sm:p-8">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Create account</h1>

          <p className="mt-2 text-gray-500">
            Register to order from Restaurant Stix
          </p>
        </div>

        <CustomerRegisterForm />

        <CustomerRegisterFooter />
      </section>
    </main>
  );
};

export default CustomerRegisterPage;
