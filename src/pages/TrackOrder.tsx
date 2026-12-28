
import { ArrowLeft, Home, PackageSearch } from "lucide-react";
import { useNavigate } from "react-router-dom";

function TrackOrder() {
  const navigate = useNavigate();

  const handleGoBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate("/");
    }
  };

  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-white px-4 py-16">
      <div className="w-full max-w-xl text-center">
        <div className="mx-auto mb-7 flex h-24 w-24 items-center justify-center rounded-full bg-[#E9D6B1]/40">
          <PackageSearch className="h-12 w-12 text-[#16264C]" strokeWidth={1.5} />
        </div>

        <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#16264C]">
          Order Tracking
        </p>

        <h1 className="mb-4 text-3xl font-bold text-[#16264C] sm:text-4xl">
          Tracking Is Not Available Yet
        </h1>

        <p className="mx-auto mb-8 max-w-md text-sm leading-7 text-[#16264C]/70 sm:text-base">
          Your order tracking details are currently unavailable.
          Your order may not have been completed, or tracking information
          may not be available yet. Please check your order details
          or return to the homepage.
        </p>

        <div className="flex flex-col justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={handleGoBack}
            className="inline-flex items-center justify-center gap-2 rounded-md border border-[#16264C] px-6 py-3 text-sm font-semibold text-[#16264C] transition-colors hover:border-[#F58A1F] hover:bg-[#F58A1F] hover:text-[#101010]"
          >
            <ArrowLeft size={17} />
            Go Back
          </button>

          <button
            type="button"
            onClick={() => navigate("/")}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-[#16264C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F58A1F]"
          >
            <Home size={17} />
            Back to Home
          </button>
        </div>
      </div>
    </main>
  );
}

export default TrackOrder;
