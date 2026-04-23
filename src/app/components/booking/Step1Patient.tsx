import { useState } from 'react';
import { User, Mail, Phone, Calendar, MapPin, FileText, ChevronRight } from 'lucide-react';
import type { PatientInfo } from '../../../lib/bookingStore';

// ⚠️ IMPORTANT: InputWrapper must be defined OUTSIDE the component.
// If defined inside, React treats it as a new component type on every render,
// causing inputs to remount and lose focus after each keystroke.
function InputWrapper({ children, error }: { children: React.ReactNode; error?: string }) {
  return (
    <div>
      {children}
      {error && (
        <p className="mt-1.5 text-xs text-red-500 flex items-center gap-1">
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

interface Props {
  data: PatientInfo;
  onChange: (data: PatientInfo) => void;
  onNext: () => void;
}

export default function Step1Patient({ data, onChange, onNext }: Props) {
  const [errors, setErrors] = useState<Partial<Record<keyof PatientInfo, string>>>({});

  const set = (field: keyof PatientInfo, value: string) => {
    onChange({ ...data, [field]: value });
    if (errors[field]) setErrors((e) => ({ ...e, [field]: '' }));
  };

  const validate = () => {
    const e: Partial<Record<keyof PatientInfo, string>> = {};
    if (!data.name.trim()) e.name = 'Full name is required';
    if (!data.email.trim()) e.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) e.email = 'Invalid email address';
    if (!data.phone.trim()) e.phone = 'Phone number is required';
    if (!data.dob) e.dob = 'Date of birth is required';
    if (!data.gender) e.gender = 'Please select a gender';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleNext = () => {
    if (validate()) onNext();
  };

  const inputCls = (field: keyof PatientInfo) =>
    `w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 rounded-xl text-sm text-slate-800 placeholder-slate-400 transition-all outline-none focus:bg-white ${
      errors[field]
        ? 'border-red-300 focus:border-red-400'
        : 'border-transparent focus:border-blue-400'
    }`;

  return (
    <div className="p-6 sm:p-8">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800 mb-1">Patient Registration</h2>
        <p className="text-slate-500 text-sm">Please provide your details to proceed with the booking</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {/* Full Name */}
        <InputWrapper error={errors.name}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Full Name <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={data.name}
              onChange={(e) => set('name', e.target.value)}
              className={inputCls('name')}
              placeholder="John Smith"
            />
          </div>
        </InputWrapper>

        {/* Email */}
        <InputWrapper error={errors.email}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Email Address <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="email"
              value={data.email}
              onChange={(e) => set('email', e.target.value)}
              className={inputCls('email')}
              placeholder="john@example.com"
            />
          </div>
        </InputWrapper>

        {/* Phone */}
        <InputWrapper error={errors.phone}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Phone Number <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="tel"
              value={data.phone}
              onChange={(e) => set('phone', e.target.value)}
              className={inputCls('phone')}
              placeholder="+1 (555) 000-0000"
            />
          </div>
        </InputWrapper>

        {/* Date of Birth */}
        <InputWrapper error={errors.dob}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Date of Birth <span className="text-red-400">*</span>
          </label>
          <div className="relative">
            <Calendar className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="date"
              value={data.dob}
              onChange={(e) => set('dob', e.target.value)}
              max={new Date().toISOString().split('T')[0]}
              className={inputCls('dob')}
            />
          </div>
        </InputWrapper>

        {/* Gender */}
        <InputWrapper error={errors.gender}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Gender <span className="text-red-400">*</span>
          </label>
          <div className="flex gap-3">
            {['Male', 'Female', 'Other'].map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => set('gender', g)}
                className={`flex-1 py-3.5 rounded-xl text-sm font-medium border-2 transition-all ${
                  data.gender === g
                    ? 'bg-blue-600 text-white border-blue-600'
                    : 'bg-slate-50 text-slate-600 border-transparent hover:border-blue-200'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </InputWrapper>

        {/* Address */}
        <InputWrapper error={errors.address}>
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Address
          </label>
          <div className="relative">
            <MapPin className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
            <input
              type="text"
              value={data.address}
              onChange={(e) => set('address', e.target.value)}
              className={inputCls('address')}
              placeholder="123 Main St, City, State"
            />
          </div>
        </InputWrapper>

        {/* Medical Notes - full width */}
        <div className="sm:col-span-2">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Medical Notes / Reason for Visit
          </label>
          <div className="relative">
            <FileText className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400 pointer-events-none" />
            <textarea
              value={data.medicalNotes}
              onChange={(e) => set('medicalNotes', e.target.value)}
              rows={3}
              className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl text-sm text-slate-800 placeholder-slate-400 transition-all outline-none focus:bg-white focus:border-blue-400 resize-none"
              placeholder="Brief description of your symptoms or reason for visit..."
            />
          </div>
        </div>
      </div>

      <div className="mt-8 flex justify-end">
        <button
          onClick={handleNext}
          className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 text-white px-8 py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-105"
        >
          Continue
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
