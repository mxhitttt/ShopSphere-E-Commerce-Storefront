
import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Home,
  MapPin,
  MapPinned,
  Pencil,
  Plus,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

type Address = {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  addressLine: string;
  landmark: string;
  city: string;
  state: string;
  postalCode: string;
  addressType: "Home" | "Work" | "Other";
  isDefault: boolean;
};

const STORAGE_KEY = "shopsphere-addresses";

const emptyForm = {
  fullName: "",
  phone: "",
  email: "",
  addressLine: "",
  landmark: "",
  city: "",
  state: "",
  postalCode: "",
  addressType: "Home" as Address["addressType"],
};

function Address() {
  const navigate = useNavigate();

  const [addresses, setAddresses] = useState<Address[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState(emptyForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedAddresses = localStorage.getItem(STORAGE_KEY);

      if (savedAddresses) {
        const parsed = JSON.parse(savedAddresses);

        if (Array.isArray(parsed)) {
          setAddresses(parsed);
        }
      }
    } catch {
      setAddresses([]);
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(addresses));
    }
  }, [addresses, loaded]);

  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [name]: "",
    }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Please enter the recipient's name.";
    }

    if (!/^[0-9]{10}$/.test(formData.phone.replace(/\s/g, ""))) {
      newErrors.phone = "Enter a valid 10-digit phone number.";
    }

    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address.";
    }

    if (!formData.addressLine.trim()) {
      newErrors.addressLine = "Please enter your complete address.";
    }

    if (!formData.city.trim()) {
      newErrors.city = "Please enter your city.";
    }

    if (!formData.state.trim()) {
      newErrors.state = "Please enter your state.";
    }

    if (!/^[0-9]{6}$/.test(formData.postalCode.trim())) {
      newErrors.postalCode = "Enter a valid 6-digit PIN code.";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const resetForm = () => {
    setFormData(emptyForm);
    setErrors({});
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!validateForm()) return;

    const updatedAddress: Address = {
      ...formData,
      id: editingId ?? crypto.randomUUID(),
      isDefault: editingId
        ? addresses.find((address) => address.id === editingId)?.isDefault ?? false
        : addresses.length === 0,
    };

    if (editingId) {
      setAddresses((previous) =>
        previous.map((address) =>
          address.id === editingId ? updatedAddress : address
        )
      );
    } else {
      setAddresses((previous) => [...previous, updatedAddress]);
    }

    resetForm();
  };

  const handleEdit = (address: Address) => {
    setFormData({
      fullName: address.fullName,
      phone: address.phone,
      email: address.email,
      addressLine: address.addressLine,
      landmark: address.landmark,
      city: address.city,
      state: address.state,
      postalCode: address.postalCode,
      addressType: address.addressType,
    });

    setEditingId(address.id);
    setShowForm(true);
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = (id: string) => {
    const addressToDelete = addresses.find((address) => address.id === id);

    if (!addressToDelete) return;

    if (!window.confirm("Are you sure you want to delete this address?")) {
      return;
    }

    setAddresses((previous) => {
      const remaining = previous.filter((address) => address.id !== id);

      if (addressToDelete.isDefault && remaining.length > 0) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }

      return remaining;
    });
  };

  const handleSetDefault = (id: string) => {
    setAddresses((previous) =>
      previous.map((address) => ({
        ...address,
        isDefault: address.id === id,
      }))
    );
  };

  const openNewForm = () => {
    setFormData(emptyForm);
    setEditingId(null);
    setErrors({});
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const inputClass =
    "w-full rounded-lg border border-[#E9D6B1] bg-white px-4 py-3 text-sm text-[#16264C] outline-none transition-colors placeholder:text-[#16264C]/35 focus:border-[#F58A1F]";

  const labelClass = "mb-2 block text-sm font-semibold text-[#16264C]";

  const renderError = (field: string) =>
    errors[field] ? (
      <p className="mt-1.5 text-xs text-[#F58A1F]">{errors[field]}</p>
    ) : null;

  return (
    <main className="min-h-screen bg-white px-4 py-12 text-[#16264C] sm:px-8 lg:px-12 lg:py-16">
      <div className="mx-auto max-w-7xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#16264C] transition-colors hover:text-[#F58A1F]"
        >
          <ArrowLeft size={17} />
          Go Back
        </button>

        <section className="mb-10 flex flex-col justify-between gap-6 border-b border-[#E9D6B1] pb-8 sm:flex-row sm:items-end">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.18em] text-[#F58A1F]">
              Your Account
            </p>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              My Addresses
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-7 text-[#16264C]/65 sm:text-base">
              Manage your delivery addresses and choose where you want your
              orders to arrive.
            </p>
          </div>

          <button
            type="button"
            onClick={openNewForm}
            className="inline-flex w-fit items-center justify-center gap-2 rounded-lg bg-[#16264C] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F58A1F]"
          >
            <Plus size={18} />
            Add New Address
          </button>
        </section>

        {showForm && (
          <section className="mb-12 rounded-2xl border border-[#E9D6B1] bg-white p-5 shadow-sm sm:p-8">
            <div className="mb-7 flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold sm:text-2xl">
                  {editingId ? "Edit Address" : "Add a New Address"}
                </h2>
                <p className="mt-1 text-sm text-[#16264C]/60">
                  Enter your complete delivery details.
                </p>
              </div>

              <button
                type="button"
                onClick={resetForm}
                aria-label="Close address form"
                className="rounded-lg border border-[#E9D6B1] p-2 transition-colors hover:border-[#F58A1F] hover:text-[#F58A1F]"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="fullName" className={labelClass}>
                    Full Name *
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Recipient's full name"
                    className={inputClass}
                  />
                  {renderError("fullName")}
                </div>

                <div>
                  <label htmlFor="phone" className={labelClass}>
                    Phone Number *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={inputClass}
                  />
                  {renderError("phone")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="email" className={labelClass}>
                    Email Address
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={inputClass}
                  />
                  {renderError("email")}
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="addressLine" className={labelClass}>
                    Flat, House No., Building, Street *
                  </label>
                  <textarea
                    id="addressLine"
                    name="addressLine"
                    rows={3}
                    value={formData.addressLine}
                    onChange={handleChange}
                    placeholder="Enter your complete street address"
                    className={`${inputClass} resize-y`}
                  />
                  {renderError("addressLine")}
                </div>

                <div>
                  <label htmlFor="landmark" className={labelClass}>
                    Landmark (Optional)
                  </label>
                  <input
                    id="landmark"
                    name="landmark"
                    value={formData.landmark}
                    onChange={handleChange}
                    placeholder="Nearby landmark"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label htmlFor="postalCode" className={labelClass}>
                    PIN Code *
                  </label>
                  <input
                    id="postalCode"
                    name="postalCode"
                    inputMode="numeric"
                    maxLength={6}
                    value={formData.postalCode}
                    onChange={handleChange}
                    placeholder="6-digit PIN code"
                    className={inputClass}
                  />
                  {renderError("postalCode")}
                </div>

                <div>
                  <label htmlFor="city" className={labelClass}>
                    City *
                  </label>
                  <input
                    id="city"
                    name="city"
                    value={formData.city}
                    onChange={handleChange}
                    placeholder="Your city"
                    className={inputClass}
                  />
                  {renderError("city")}
                </div>

                <div>
                  <label htmlFor="state" className={labelClass}>
                    State *
                  </label>
                  <input
                    id="state"
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    placeholder="Your state"
                    className={inputClass}
                  />
                  {renderError("state")}
                </div>

                <div>
                  <label htmlFor="addressType" className={labelClass}>
                    Address Type
                  </label>
                  <select
                    id="addressType"
                    name="addressType"
                    value={formData.addressType}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option value="Home">Home</option>
                    <option value="Work">Work</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col-reverse gap-3 border-t border-[#E9D6B1] pt-6 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-lg border border-[#E9D6B1] px-6 py-3 text-sm font-semibold text-[#16264C] transition-colors hover:border-[#F58A1F] hover:text-[#F58A1F]"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-lg bg-[#16264C] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#F58A1F]"
                >
                  {editingId ? "Save Changes" : "Save Address"}
                </button>
              </div>
            </form>
          </section>
        )}

        <section>
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-xl font-bold sm:text-2xl">
              Saved Addresses
            </h2>
            <span className="rounded-full bg-[#E9D6B1]/40 px-3 py-1 text-xs font-semibold text-[#16264C]">
              {addresses.length} {addresses.length === 1 ? "Address" : "Addresses"}
            </span>
          </div>

          {!loaded ? null : addresses.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-[#E9D6B1] px-5 py-16 text-center">
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E9D6B1]/35">
                <MapPinned size={30} className="text-[#16264C]" />
              </div>

              <h3 className="text-xl font-bold">
                No addresses saved yet
              </h3>

              <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-[#16264C]/60">
                Add your first delivery address to make your checkout
                experience easier.
              </p>

              <button
                type="button"
                onClick={openNewForm}
                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#F58A1F] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#16264C]"
              >
                <Plus size={17} />
                Add Your First Address
              </button>
            </div>
          ) : (
            <div className="grid gap-5 md:grid-cols-2">
              {addresses.map((address) => (
                <article
                  key={address.id}
                  className="rounded-xl border border-[#E9D6B1] bg-white p-5 transition-colors hover:border-[#F58A1F] sm:p-6"
                >
                  <div className="mb-5 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#E9D6B1]/40 text-[#16264C]">
                        <Home size={21} />
                      </div>

                      <div>
                        <h3 className="font-bold">{address.addressType} Address</h3>
                        <p className="mt-0.5 text-xs text-[#16264C]/55">
                          {address.fullName}
                        </p>
                      </div>
                    </div>

                    {address.isDefault && (
                      <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-[#E9D6B1]/40 px-3 py-1.5 text-xs font-semibold text-[#16264C]">
                        <Star size={12} fill="currentColor" />
                        Default
                      </span>
                    )}
                  </div>

                  <div className="space-y-2 text-sm leading-6 text-[#16264C]/75">
                    <p className="font-semibold text-[#16264C]">
                      {address.fullName}
                    </p>
                    <p>{address.addressLine}</p>
                    {address.landmark && <p>Near {address.landmark}</p>}
                    <p>
                      {address.city}, {address.state} - {address.postalCode}
                    </p>
                    <p>Phone: {address.phone}</p>
                    {address.email && <p>Email: {address.email}</p>}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E9D6B1] pt-4">
                    <button
                      type="button"
                      onClick={() => handleEdit(address)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16264C] transition-colors hover:text-[#F58A1F]"
                    >
                      <Pencil size={15} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDelete(address.id)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#16264C] transition-colors hover:text-[#F58A1F]"
                    >
                      <Trash2 size={15} />
                      Delete
                    </button>

                    {!address.isDefault && (
                      <button
                        type="button"
                        onClick={() => handleSetDefault(address.id)}
                        className="ml-auto text-sm font-semibold text-[#F58A1F] transition-colors hover:text-[#16264C]"
                      >
                        Set as Default
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>

        <div className="mt-12 flex flex-col gap-3 rounded-xl border border-[#E9D6B1] bg-[#E9D6B1]/20 p-5 sm:flex-row sm:items-center">
          <MapPin size={22} className="shrink-0 text-[#F58A1F]" />
          <p className="text-sm leading-6 text-[#16264C]/70">
            Your saved addresses are currently stored in this browser.
            They are not synced with your account or other devices.
          </p>
        </div>
      </div>
    </main>
  );
}

export default Address;
