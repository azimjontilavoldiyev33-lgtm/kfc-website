"use client";

import React, { useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faFacebookF, faTelegram, faInstagram } from '@fortawesome/free-brands-svg-icons';

export default function Page() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState('');

  return (
    <div className="w-full h-full">
      <nav className="w-[1916px] h-[95px] m-auto flex items-center justify-around sticky top-0 bg-white z-[9999]">
        <div>
          <a href="http://localhost:3000/">
            <img src="https://kfc.com.uz/admin/files/4279.svg" alt="" className="w-[100px] h-[80px] cursor-pointer" />
          </a>
        </div>
        <div className="flex gap-10">
          <a href="https://kfc.com.uz/menu#featured">
            <button className="w-[160px] h-[37px] bg-red-700 rounded-[18px] text-white cursor-pointer">Menyu</button>
          </a>
          <a href="https://kfc.com.uz/stores">
            <button className="w-[160px] h-[37px] bg-red-700 rounded-[18px] text-white cursor-pointer">Restoranlar</button>
          </a>
          <a href="https://kfc.com.uz/page/halal">
            <button className="w-[153px] h-[37px] rounded-[18px] text-white cursor-pointer">
              <img src="https://kfc.com.uz/admin/files/5234.png" alt="" className="rounded-[18px]" />
            </button>
          </a>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="w-[178px] h-[37px] bg-red-700 rounded-[18px] text-white cursor-pointer"
          >
            Hozir buyurtma berish
          </button>

          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faPhone} className="hover:text-red-800 w-[25px] h-[25px]" />
            <FontAwesomeIcon icon={faUser} className="hover:text-red-800" />
            <select className="bg-black rounded-[18px] text-white">
              <option value="UZ">UZ</option>
              <option value="ENG">EN</option>
              <option value="RU">RU</option>
            </select>
          </div>
        </div>
      </nav>

      <main>
        <section>
          <img src="https://kfc.com.uz/admin/files/5898.jpg" alt="" className="w-[1440px] m-auto mt-2 rounded-[30px]" />
        </section>
        
        <section className="m-auto text-center">
          <button className="w-[152px] h-[50px] bg-red-700 rounded-[25px] text-white mt-10">Tavsiya etiladi</button>
        </section>
        
        <section className="flex gap-4 align-center justify-center mt-10">
          <div className="card bg-base-100 w-[355px] h-[415px] shadow-xl rounded-[25px] bg-white">
            <figure className="px-10 pt-10">
              <img src="https://kfc.com.uz/admin/files/medium/medium_5556.jpg" alt="lavash" className="w-[323px] h-[222px]" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-center ml-2 text-xl">Twister Kebab original</h2>
              <p className="ml-2 mr-2">Fri kartoshkasi, salatning qarsildoq barglari, yangi tomatlar, tuzlangan bodiringlar, nozik piyoz va bir...</p>
              <div className="card-actions">
                <button className="btn btn-primary w-[323px] h-[40px] bg-red-700 rounded-[25px] text-white">29000 uzs</button>
              </div>
            </div>
          </div>
          
          <div className="card bg-base-100 w-[355px] h-[415px] shadow-xl rounded-[25px] bg-white">
            <figure className="px-10 pt-10">
              <img src="https://kfc.com.uz/admin/files/medium/medium_5124.jpg" alt="burger" className="w-[323px] h-[222px]" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-center ml-2 text-xl">Big Sanders Burger achchiq</h2>
              <p className="ml-2 mr-2">Original Big Sanders burger – nihoyatda katta va ishtahaochar! U ko'p pishloq, barra...</p>
              <div className="card-actions">
                <button className="btn btn-primary w-[323px] h-[40px] bg-red-700 rounded-[25px] text-white mt-6">38000 uzs</button>
              </div>
            </div>
          </div>
          
          <div className="card bg-base-100 w-[355px] h-[415px] shadow-xl rounded-[25px] bg-white">
            <figure className="px-10 pt-10">
              <img src="https://kfc.com.uz/admin/files/medium/medium_4473.jpg" alt="Shoes" className="w-[323px] h-[222px]" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-center ml-2 text-xl">SHEF TAUER ACHCHIQ</h2>
              <p className="ml-2 mr-2">"Burger" sousi, Achchiq tolqinda sersuv file, xashbraun, pishloq bo'lagi, aysberg salati va...</p>
              <div className="card-actions">
                <button className="btn btn-primary w-[323px] h-[40px] bg-red-700 rounded-[25px] text-white mt-6">30000 uzs</button>
              </div>
            </div>
          </div>
          
          <div className="card bg-base-100 w-[355px] h-[415px] shadow-xl rounded-[25px] bg-white">
            <figure className="px-10 pt-10">
              <img src="https://kfc.com.uz/admin/files/medium/medium_5122.jpg" alt="Shoes" className="w-[323px] h-[222px]" />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className="card-title text-center ml-2 text-xl">BIG SANDERS BURGER ORIGINAL</h2>
              <p className="ml-2 mr-2">Original Big Sanders burger – nihoyatda katta va ishtahaochar! U ko'p pishloq, barra...</p>
              <div className="card-actions">
                <button className="btn btn-primary w-[323px] h-[40px] bg-red-700 rounded-[25px] text-white mt-6">38000 uzs</button>
              </div>
            </div>
          </div>
        </section>
        
        <section className="flex mt-10 justify-center">
          <button className="w-[270px] h-[52px] bg-red-700 rounded-[25px] text-white">Barcha takliflarni ko'rish</button>
        </section>
        
        <section className="flex justify-center gap-30 mt-[70px]">
          <div className="relative w-[680px] h-[680px] rounded-4xl overflow-hidden">
            <img src="https://kfc.com.uz/admin/files/4274.jpeg" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
              <h2 className="text-3xl text-center">Bizga o'z fikringizni bildiring</h2>
              <p className="text-center mt-2">Biz bilan tajribangizni baxolang va bizga yaxshiroq bo'lishga yordam bering.</p>
              <button className="mt-6 w-[148px] h-[46px] bg-red-700 rounded-4xl">AQSH NARXI</button>
            </div>
          </div>
          
          <div className="relative w-[680px] h-[680px] rounded-4xl overflow-hidden">
            <img src="https://kfc.com.uz/admin/files/4308.jpeg" alt="" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/50"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-white px-6">
              <h2 className="text-3xl text-center">11 tarkibiy mahsulotlar</h2>
              <p className="text-center mt-2">Oziq-ovqatimizni o'zgacha qiladigan narsa.</p>
              <button className="w-[209px] h-[46px] bg-red-700 rounded-4xl mt-6">ULARNI KASHF ETING</button>
            </div>
          </div>
        </section>
        
        <section>
          <div className="flex items-center justify-center my-8">
            <div className="flex-grow border-t border-gray-300"></div>
            <div className="mx-8 px-8 py-6 bg-white">
              <img src="https://kfc.com.uz/admin/files/4279.svg" alt="KFC" className="w-[100px] h-[80px]" />
            </div>
            <div className="flex-grow border-t border-gray-300"></div>
          </div>
        </section>
        
        <section className="h-[227px] flex justify-center align-items mr-[200px]">
          <div className="w-[360px] h-[180px]">
            <p className="text-red-700">
              <FontAwesomeIcon icon={faPhone} /> +998 (78) 129 70 00
            </p>
            <div className="flex gap-2 mt-[30px]">
              <button className="w-[30px] h-[30px] bg-gray-800 text-white rounded-md">
                <FontAwesomeIcon icon={faFacebookF} />
              </button>
              <button className="w-[30px] h-[30px] bg-gray-800 text-white rounded-md">
                <FontAwesomeIcon icon={faTelegram} />
              </button>
              <button className="w-[30px] h-[30px] bg-gray-800 text-white rounded-md">
                <FontAwesomeIcon icon={faInstagram} />
              </button>
            </div>
          </div>
          
          <div className="w-[240px] h-[180px]">
            <h2 className="font-bold text-black">Ma'lumot</h2>
            <ul className="text-gray-700 mt-[10px]">
              <li>Tarix</li>
              <li>11 tarkibiy mahsulotlar!</li>
              <li>Allergenlar & To'yimli</li>
              <li>Do'konlar</li>
              <li>HALAL</li>
            </ul>
          </div>
          
          <div className="w-[240px] h-[180px]">
            <h2 className="font-bold text-black">Yordam kerakmi?</h2>
            <ul className="text-gray-700 mt-[10px]">
              <li>Biz bilan bog'lanish</li>
              <li>KFC'ga ishga qabul qilish</li>
              <li>Shartlar va shartlar</li>
            </ul>
          </div>
          
          <div className="w-[240px] h-[180px]">
            <h2 className="font-bold text-black">Hisob</h2>
            <ul className="text-gray-700 mt-[10px]">
              <li>Tizimga kirish</li>
              <li>Ro'yhatdan o'tish</li>
              <li>Parolimni unutdim</li>
            </ul>
          </div>
        </section>
      </main>
      
      <footer className="h-[109px] bg-red-700 text-white">
        <div className="h-[57px] flex justify-around items-center">
          <ul>
            <li>Maxfiylik siyosati</li>
          </ul>
          <h2 className="font-bold">© KFC UZ 2026</h2>
          <img src="https://kfc.com.uz/dist/images/template2/powered-by-fimble.svg" alt="" className="powered_by" />
        </div>
        <div className="flex justify-center gap-10">
          <div className="w-[52px] h-[52px] bg-white"></div>
          <div className="w-[52px] h-[52px] bg-white"></div>
          <div className="w-[52px] h-[52px] bg-white"></div>
        </div>
      </footer>


      {isModalOpen && (
        <>
          <div 
            className="fixed inset-0 bg-black bg-opacity-50 z-[10000]"
            onClick={() => setIsModalOpen(false)}
          ></div>

          <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 z-[10001] animate-fadeIn">
            <button 
              onClick={() => setIsModalOpen(false)}
              className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 text-3xl font-light leading-none"
            >
              ×
            </button>

            <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
              Tizimga kirish
            </h2>

            <label className="block text-sm font-medium text-gray-700 mb-2">
              Telefon raqamini kiriting
            </label>

            <div className="flex gap-2 mb-6">
              <select className="border border-gray-300 rounded-lg px-3 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500 bg-white">
                <option>998</option>
              </select>
              <input
                type="tel"
                placeholder="__ ___ __ __"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                
                className="flex-1 border border-gray-300 rounded-lg px-4 py-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-red-500"
              />
            </div>

            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3.5 rounded-full mb-6 transition-colors shadow-md">
              Davom etish
            </button>

            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">yoki bilan</span>
              </div>
            </div>

            <button className="w-full border border-gray-300 rounded-lg py-3 mb-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-gray-700 font-medium">bilan davom eting Google</span>
            </button>

            <button className="w-full border border-gray-300 rounded-lg py-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span className="text-gray-700 font-medium">bilan davom eting Email</span>
            </button>
          </div>
        </>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: scale(0.95) translate(-50%, -50%);
          }
          to {
            opacity: 1;
            transform: scale(1) translate(-50%, -50%);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }
      `}</style>
    </div>
  );
}