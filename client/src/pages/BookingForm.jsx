import { useLocation, useNavigate } from 'react-router-dom'
import { useState } from 'react'

export default function BookingForm() {
  const { state } = useLocation()
  const navigate = useNavigate()
  const seat = state?.seat

  const [form, setForm] = useState({ name: '', gender: '', phone: '' })
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.gender) e.gender = 'Please select gender'
    if (!form.phone.trim()) e.phone = 'Phone is required'
    return e
  }

  const handleConfirm = async () => {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }

    try {
      const res = await fetch('https://slot-booking-main.onrender.com/api/seats/book', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          seat_id: seat.id,
          name: form.name,
          gender: form.gender,
          phone: form.phone,
        })
      })

      const data = await res.json()
      if (!res.ok) { alert(data.error); return }

      alert(`Seat ${seat?.label} booked for ${form.name}!`)
      navigate('/')
    } catch {
      alert('Something went wrong. Try again.')
    }
  }

  return (
    <div
      className="min-h-screen bg-[#080d1a] text-[#e8edf8] px-4 py-10"
      style={{
        backgroundImage: `
          radial-gradient(ellipse 60% 40% at 50% -10%, rgba(245,166,35,0.08) 0%, transparent 70%),
          repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(30,45,80,0.3) 39px, rgba(30,45,80,0.3) 40px),
          repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(30,45,80,0.3) 39px, rgba(30,45,80,0.3) 40px)
        `
      }}
    >
      <div className="max-w-md mx-auto">

        {/* Back button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 mb-8 text-[#5a6a8a] hover:text-[#e8edf8] transition-colors group"
        >
          <span className="w-8 h-8 flex items-center justify-center border border-[#1e2d50] rounded-lg text-sm group-hover:border-[#f5a623] group-hover:bg-[rgba(245,166,35,0.1)] group-hover:text-[#f5a623] transition-all">
            ←
          </span>
          <span className="font-mono text-[10px] tracking-widest uppercase">Back to seats</span>
        </button>

        {/* Page heading */}
        <h1 className="text-2xl font-black tracking-tight mb-1">Passenger Details</h1>
        <p className="font-mono text-[11px] text-[#5a6a8a] tracking-wider mb-7">
          Hyderabad → Vizag &nbsp;·&nbsp; <span className="text-[#f5a623]">22:00</span> · Mar 20, 2026
        </p>

        {/* Trip summary card */}
        <div className="relative bg-[#0e1628] border border-[#1e2d50] rounded-2xl p-5 mb-5 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[#f5a623] to-transparent" />

          <p className="font-mono text-[9px] text-[#5a6a8a] tracking-[0.12em] uppercase mb-3">Trip Summary</p>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-base font-bold tracking-tight">Hyderabad → Vizag</p>
              <p className="font-mono text-[11px] text-[#5a6a8a] mt-0.5">NueGo Smart Bus · 22:00 PM</p>
            </div>
            <div className="flex flex-col items-end gap-1.5">
              <div className="bg-[rgba(79,142,240,0.12)] border border-[rgba(79,142,240,0.35)] text-[#4f8ef0] font-mono text-xs font-medium px-3 py-1.5 rounded-lg">
                Seat {seat?.label}
              </div>
              <div className="bg-[rgba(245,166,35,0.12)] border border-[rgba(245,166,35,0.2)] text-[#f5a623] font-mono text-xs px-3 py-1 rounded-lg">
                ₹ 850
              </div>
            </div>
          </div>
        </div>

        {/* Form card */}
        <div className="relative bg-[#0e1628] border border-[#1e2d50] rounded-2xl p-6 mb-5 overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-0.5 bg-linear-to-r from-transparent via-[#1e2d50] to-transparent" />

          <p className="font-mono text-[9px] text-[#5a6a8a] tracking-[0.12em] uppercase mb-5">Passenger Info</p>

          {/* Name */}
          <div className="mb-5">
            <label className="block font-mono text-[10px] text-[#5a6a8a] tracking-widest uppercase mb-2">
              Full Name
            </label>
            <input
              type="text"
              placeholder="e.g. Chandu Sudai"
              value={form.name}
              onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
              className="w-full bg-[#131d35] border border-[#1e2d50] rounded-xl px-4 py-3 text-sm text-[#e8edf8] placeholder-[#3a4a6a] font-mono focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[rgba(245,166,35,0.3)] transition-all"
            />
            {errors.name && <p className="text-[#f04f5f] font-mono text-[10px] mt-1.5">{errors.name}</p>}
          </div>

          {/* Gender */}
          <div className="mb-5">
            <label className="block font-mono text-[10px] text-[#5a6a8a] tracking-widest uppercase mb-2">
              Gender
            </label>
            <select
              value={form.gender}
              onChange={e => setForm(f => ({ ...f, gender: e.target.value }))}
              className="w-full bg-[#131d35] border border-[#1e2d50] rounded-xl px-4 py-3 text-sm font-mono text-[#e8edf8] focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[rgba(245,166,35,0.3)] transition-all appearance-none cursor-pointer"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Others</option>
            </select>
            {errors.gender && <p className="text-[#f04f5f] font-mono text-[10px] mt-1.5">{errors.gender}</p>}
          </div>

          {/* Phone */}
          <div>
            <label className="block font-mono text-[10px] text-[#5a6a8a] tracking-widest uppercase mb-2">
              Phone Number
            </label>
            <input
              type="text"
              placeholder="e.g. 6303221166"
              value={form.phone}
              onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
              className="w-full bg-[#131d35] border border-[#1e2d50] rounded-xl px-4 py-3 text-sm text-[#e8edf8] placeholder-[#3a4a6a] font-mono focus:outline-none focus:border-[#f5a623] focus:ring-1 focus:ring-[rgba(245,166,35,0.3)] transition-all"
            />
            {errors.phone && <p className="text-[#f04f5f] font-mono text-[10px] mt-1.5">{errors.phone}</p>}
          </div>
        </div>

        {/* Confirm button */}
        <button
          onClick={handleConfirm}
          className="w-full py-4 rounded-xl font-black text-[15px] tracking-wide text-[#080d1a] bg-linear-to-br from-[#f5a623] to-[#c47e0e] hover:shadow-[0_8px_32px_rgba(245,166,35,0.4)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
        >
          Confirm Booking →
        </button>

      </div>
    </div>
  )
}