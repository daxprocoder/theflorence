import { useState, useEffect } from 'react';
import { X, User, Stethoscope, CalendarDays, CheckCircle } from 'lucide-react';
import Step1Patient from './Step1Patient';
import Step2Doctor from './Step2Doctor';
import Step3Schedule from './Step3Schedule';
import Step4Confirm from './Step4Confirm';
import { DOCTORS } from './Step2Doctor';
import type { PatientInfo, Booking } from '../../../lib/bookingStore';
import { saveBooking, generateBookingId } from '../../../lib/bookingStore';
import { generateMeetLink, generateGoogleCalendarLink } from '../../../lib/calendarUtils';

type Step = 1 | 2 | 3 | 4;

const STEPS = [
  { id: 1, label: 'Patient Info', icon: User },
  { id: 2, label: 'Doctor',       icon: Stethoscope },
  { id: 3, label: 'Schedule',     icon: CalendarDays },
  { id: 4, label: 'Confirm',      icon: CheckCircle },
];

const DEFAULT_PATIENT: PatientInfo = {
  name: '',
  email: '',
  phone: '',
  dob: '',
  gender: '',
  address: '',
  medicalNotes: '',
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: Props) {
  const [step, setStep]               = useState<Step>(1);
  const [patient, setPatient]         = useState<PatientInfo>(DEFAULT_PATIENT);
  const [doctorId, setDoctorId]       = useState('');
  const [consultType, setConsultType] = useState('');
  const [date, setDate]               = useState('');
  const [slot, setSlot]               = useState('');
  const [booking, setBooking]         = useState<Booking | null>(null);

  // Prevent body scroll when modal open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  // Reset when modal closes
  useEffect(() => {
    if (!isOpen) {
      setTimeout(() => {
        setStep(1);
        setPatient(DEFAULT_PATIENT);
        setDoctorId('');
        setConsultType('');
        setDate('');
        setSlot('');
        setBooking(null);
      }, 300);
    }
  }, [isOpen]);

  const handleConfirm = () => {
    const doctor = DOCTORS.find((d) => d.id === doctorId)!;
    // Pre-generate ID so the Jitsi room name is permanently tied to the booking
    const bookingId = generateBookingId();
    const meetLink = generateMeetLink(bookingId);
    const calendarLink = generateGoogleCalendarLink({
      title: `Appointment with ${doctor.name}`,
      description: `Florence Hospital appointment\nPatient: ${patient.name}\nType: ${consultType}`,
      date,
      timeSlot: slot,
      doctorName: doctor.name,
      meetLink,
      consultationType: consultType as any,
    });

    const saved = saveBooking({
      id: bookingId,
      patient,
      doctorId,
      doctorName: doctor.name,
      consultationType: consultType as any,
      date,
      timeSlot: slot,
      meetLink,
      calendarLink,
    });
    setBooking(saved);
    setStep(4);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
        onClick={step !== 4 ? onClose : undefined}
      />

      {/* Modal */}
      <div className="relative w-full max-w-2xl max-h-[90vh] bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in fade-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="relative bg-gradient-to-r from-[#0d47a1] via-[#1565c0] to-[#1976d2] px-6 py-5 flex-shrink-0">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h1 className="text-white font-bold text-lg">Book Appointment</h1>
              <p className="text-blue-200 text-xs mt-0.5">Florence Hospital</p>
            </div>
            {step !== 4 && (
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            )}
          </div>

          {/* Step Progress */}
          <div className="flex items-center gap-0">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const isActive = step === s.id;
              const isDone = step > s.id;
              return (
                <div key={s.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                      isDone
                        ? 'bg-green-400'
                        : isActive
                        ? 'bg-white'
                        : 'bg-white/20'
                    }`}>
                      {isDone
                        ? <CheckCircle className="w-4 h-4 text-white" />
                        : <Icon className={`w-4 h-4 ${isActive ? 'text-blue-600' : 'text-white/50'}`} />}
                    </div>
                    <span className={`text-[10px] mt-1 font-medium whitespace-nowrap ${
                      isActive ? 'text-white' : isDone ? 'text-blue-200' : 'text-white/40'
                    }`}>
                      {s.label}
                    </span>
                  </div>
                  {i < STEPS.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-1 mb-4 transition-all duration-500 ${step > s.id ? 'bg-green-400' : 'bg-white/20'}`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Body (scrollable) */}
        <div className="overflow-y-auto flex-1">
          {step === 1 && (
            <Step1Patient
              data={patient}
              onChange={setPatient}
              onNext={() => setStep(2)}
            />
          )}
          {step === 2 && (
            <Step2Doctor
              doctorId={doctorId}
              consultationType={consultType}
              onDoctorChange={setDoctorId}
              onConsultationChange={setConsultType}
              onNext={() => setStep(3)}
              onBack={() => setStep(1)}
            />
          )}
          {step === 3 && (
            <Step3Schedule
              doctorId={doctorId}
              selectedDate={date}
              selectedSlot={slot}
              onDateChange={setDate}
              onSlotChange={setSlot}
              onNext={handleConfirm}
              onBack={() => setStep(2)}
            />
          )}
          {step === 4 && booking && (
            <Step4Confirm
              booking={booking}
              onBack={() => setStep(3)}
              onClose={onClose}
            />
          )}
        </div>
      </div>
    </div>
  );
}
