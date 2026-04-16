import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaCar, FaEnvelope, FaPhone, FaUser, FaComment } from 'react-icons/fa'

const Contact = () => {
  const [show, setShow] = useState(false)
  const [activeField, setActiveField] = useState(null)
  
  
  const [formData, setFormData] = useState({ 
    name: '', email: '', phone: '', carType: '', message: '' 
  })
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ msg: '', type: '' })

  useEffect(() => {
    const t = setTimeout(() => setShow(true), 200)
    return () => clearTimeout(t)
  }, [])

 
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
   //hjek gabimin kru fillon me shkrujt
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    let newErrors = {}

    if (!formData.name.trim()) newErrors.name = 'Emri kërkohet'
    if (!/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = 'Email jo valid'
    if (formData.phone && !/^\+?[0-9]{7,15}$/.test(formData.phone)) {
      newErrors.phone = 'Numër jo valid'
    }
    if (!formData.carType) newErrors.carType = 'Zgjidhni makinën'
    if (formData.message.length < 10) newErrors.message = 'Mesazhi shumë i shkurtër'

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      emailjs.send('service_w8m82ma', 'template_211e0dg', formData, 'vYoPe_7nfUhpWwUZR')
        .then(() => {
          setStatus({ msg: 'Mesazhi u dërgua me sukses!', type: 'success' })
          setFormData({ name: '', email: '', phone: '', carType: '', message: '' })
        })
        .catch((err) => {
          console.error(err)
          setStatus({ msg: 'Gabim gjatë dërgimit.', type: 'error' })
        })
    }
  }

  return (
    <div className="min-h-screen bg-black py-16 sm:py-32 px-4 sm:px-6 lg:px-8 text-white">
      <div className="max-w-5xl mx-auto">

        {/* Headeri */}
        <div className={`text-center mb-12 transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h1 className="text-4xl sm:text-6xl font-bold mb-4 bg-clip-text text-transparent bg-linear-to-r from-orange-400 to-orange-500">
            Contact Our Team
          </h1>
          <p className="text-gray-400 text-lg">Fill out the form and we’ll get back to you shortly.</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">

          {/* karda info */}
          <div className={`lg:w-2/5 bg-gray-900/70 rounded-3xl p-8 space-y-6 border border-gray-800 shadow-xl transition-all duration-700 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <h2 className="text-2xl font-semibold border-b border-gray-800 pb-4">Our Info</h2>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-center gap-4 hover:text-orange-400 transition-colors cursor-pointer">
                <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500"><FaPhone /></div>
                <span>+91 8299431275</span>
              </div>
              <div className="flex items-center gap-4 hover:text-orange-400 transition-colors cursor-pointer">
                <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500"><FaEnvelope /></div>
                <span>info@AutoBariX.com</span>
              </div>
              <div className="flex items-center gap-4 hover:text-orange-400 transition-colors cursor-pointer">
                <div className="bg-orange-500/10 p-3 rounded-xl text-orange-500"><FaCar /></div>
                <span>Car Rental Support</span>
              </div>
            </div>
          </div>

          {/* Forma */}
          <div className={`lg:w-3/5 bg-gray-900/70 rounded-3xl p-6 sm:p-8 border border-gray-800 shadow-xl transition-all duration-700 delay-100 ${show ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Inputs Dinamikë */}
                {[
                  { id: 'name', icon: <FaUser />, type: 'text', placeholder: 'Full Name' },
                  { id: 'email', icon: <FaEnvelope />, type: 'email', placeholder: 'Email Address' },
                  { id: 'phone', icon: <FaPhone />, type: 'tel', placeholder: 'Phone (+383...)' },
                  { id: 'carType', icon: <FaCar />, type: 'select', placeholder: 'Select Car' }
                ].map((f) => (
                  <div key={f.id} className="relative group">
                    <div className={`absolute inset-y-0 left-0 pl-4 flex items-center text-orange-400 transition-all ${activeField === f.id ? 'scale-110' : ''}`}>
                      {f.icon}
                    </div>

                    {f.type !== 'select' ? (
                      <input
                        type={f.type}
                        name={f.id}
                        value={formData[f.id]}
                        onChange={handleChange}
                        onFocus={() => setActiveField(f.id)}
                        onBlur={() => setActiveField(null)}
                        placeholder={f.placeholder}
                        className={`w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-800 border ${errors[f.id] ? 'border-red-500' : 'border-gray-700'} focus:border-orange-500 focus:outline-none transition-all`}
                      />
                    ) : (
                      <select
                        name="carType"
                        value={formData.carType}
                        onChange={handleChange}
                        onFocus={() => setActiveField('carType')}
                        onBlur={() => setActiveField(null)}
                        className={`w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-800 border ${errors.carType ? 'border-red-500' : 'border-gray-700'} focus:border-orange-500 focus:outline-none appearance-none cursor-pointer`}
                      >
                        <option value="">{f.placeholder}</option>
                        {['Economy', 'SUV', 'Luxury', 'Sports'].map(car => (
                          <option key={car} value={car}>{car}</option>
                        ))}
                      </select>
                    )}
                    {errors[f.id] && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors[f.id]}</p>}
                  </div>
                ))}
              </div>

              {/* Message Field */}
              <div className="relative group">
                <div className="absolute top-4 left-4 text-orange-400"><FaComment /></div>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  onFocus={() => setActiveField('message')}
                  onBlur={() => setActiveField(null)}
                  rows={4}
                  placeholder="Your Message..."
                  className={`w-full pl-12 pr-4 py-4 rounded-2xl bg-gray-800 border ${errors.message ? 'border-red-500' : 'border-gray-700'} focus:border-orange-500 focus:outline-none transition-all resize-none`}
                />
                {errors.message && <p className="text-red-500 text-xs mt-1 ml-2 font-medium">{errors.message}</p>}
              </div>

              {/* Submit Button */}
              <button 
                type="submit" 
                className="w-full bg-linear-to-r from-orange-500 to-orange-400 py-4 rounded-2xl text-white font-bold text-lg hover:shadow-[0_0_20px_rgba(249,115,22,0.3)] active:scale-95 transition-all duration-300"
              >
                Send Message
              </button>

              {status.msg && (
                <div className={`p-4 rounded-xl text-center font-medium ${status.type === 'success' ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-400'}`}>
                  {status.msg}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Contact