import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const Contact: React.FC = () => {
  const { t } = useLanguage();

  return (
    <section className="py-24 bg-white text-slate-900">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Contact Info */}
            <div>
                <span className="text-amber-600 font-bold tracking-widest text-sm uppercase">{t.contact.badge}</span>
                <h2 className="text-4xl md:text-5xl font-serif mt-4 mb-8">{t.contact.title}</h2>
                <p className="text-slate-600 mb-10 leading-relaxed">
                    {t.contact.desc}
                </p>

                <div className="space-y-6">
                    <div className="flex items-start gap-4">
                        <MapPin className="text-amber-600 w-6 h-6 mt-1" />
                        <div>
                            <h5 className="font-bold text-lg text-slate-900">{t.contact.headquarters}</h5>
                            <p className="text-slate-600">123 Teheran-ro, Gangnam-gu<br/>{t.contact.map === "지도 영역" ? "서울, 대한민국" : "Seoul, South Korea"}</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Phone className="text-amber-600 w-6 h-6 mt-1" />
                        <div>
                            <h5 className="font-bold text-lg text-slate-900">{t.contact.phone}</h5>
                            <p className="text-slate-600">+82 2-1234-5678</p>
                        </div>
                    </div>
                    <div className="flex items-start gap-4">
                        <Mail className="text-amber-600 w-6 h-6 mt-1" />
                        <div>
                            <h5 className="font-bold text-lg text-slate-900">{t.contact.email}</h5>
                            <p className="text-slate-600">contact@saletoile.com</p>
                        </div>
                    </div>
                </div>

                {/* Map Placeholder */}
                <div className="mt-10 h-48 bg-slate-200 rounded-lg flex items-center justify-center border border-slate-300">
                     <span className="text-slate-500 font-medium flex items-center gap-2">
                        <MapPin size={16} /> {t.contact.map}
                     </span>
                </div>
            </div>

            {/* Form */}
            <div className="bg-slate-50 p-8 md:p-12 rounded-2xl shadow-xl border border-slate-100">
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.formType}</label>
                        <select className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all text-slate-600">
                            <option>{t.contact.opt1}</option>
                            <option>{t.contact.opt2}</option>
                            <option>{t.contact.opt3}</option>
                            <option>{t.contact.opt4}</option>
                        </select>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.labelName}</label>
                            <input type="text" className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-amber-500 transition-all" placeholder={t.contact.phName} />
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.labelCompany}</label>
                            <input type="text" className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-amber-500 transition-all" placeholder={t.contact.phCompany} />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.labelEmail}</label>
                        <input type="email" className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-amber-500 transition-all" placeholder={t.contact.phEmail} />
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-slate-700 mb-2">{t.contact.labelMsg}</label>
                        <textarea className="w-full px-4 py-3 bg-white border border-slate-300 rounded focus:outline-none focus:border-amber-500 transition-all h-32 resize-none" placeholder={t.contact.phMsg}></textarea>
                    </div>

                    <button className="w-full bg-slate-900 text-white font-bold py-4 rounded hover:bg-amber-500 hover:text-white transition-all duration-300 uppercase tracking-widest shadow-lg">
                        {t.contact.btnSend}
                    </button>
                </form>
            </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;