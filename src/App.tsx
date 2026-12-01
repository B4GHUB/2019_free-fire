/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FolderArchive, 
  Smartphone, 
  Flame, 
  BookOpen, 
  Download, 
  Github, 
  ExternalLink, 
  Copy, 
  Check, 
  Layers, 
  ArrowRight,
  Store,
  Code2,
  Terminal
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'zarchiver' | 'virtualmaster' | 'freefire' | 'tutorial' | 'github-guide'>('home');
  const [copiedLink, setCopiedLink] = useState<string | null>(null);

  const mediaFireUrl = "https://www.mediafire.com/file/wqby4fya50suyqf/B4GHUB.zip/file";
  const zarchiverPlayStore = "https://play.google.com/store/apps/details?id=ru.zdevs.zarchiver";
  const virtualMasterPlayStore = "https://play.google.com/store/search?q=Virtual+Master+Android&c=apps";

  const handleCopy = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedLink(label);
    setTimeout(() => setCopiedLink(null), 2500);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-orange-500 selection:text-white" dir="rtl">
      {/* Top Notification Bar */}
      <div className="bg-gradient-to-l from-orange-600 via-amber-600 to-yellow-600 text-white text-xs py-2 px-4 text-center font-medium shadow-sm flex items-center justify-center gap-2">
        <Github className="w-4 h-4 shrink-0" />
        <span>راهنمای آپلود و راه‌اندازی پروژه در گیت‌هاب شما آماده است</span>
      </div>

      {/* Header / Navbar */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-slate-950/80 border-b border-slate-800/80 px-4 lg:px-8 py-3.5">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-orange-600 to-amber-500 flex items-center justify-center shadow-lg shadow-orange-500/20">
              <Flame className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-base font-bold tracking-tight text-white">مرکز تخصصی اندروید و فری‌فایر</h1>
              <p className="text-[11px] text-slate-400">لینک‌های مستقیم گوگل‌پلی و مدیافایر B4GHUB</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-1 bg-slate-900/80 p-1.5 rounded-xl border border-slate-800">
            <button 
              onClick={() => setActiveTab('home')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'home' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              صفحه اصلی
            </button>
            <button 
              onClick={() => setActiveTab('zarchiver')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'zarchiver' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              ۱. ZArchiver (گوگل‌پلی)
            </button>
            <button 
              onClick={() => setActiveTab('virtualmaster')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'virtualmaster' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              ۲. Virtual Master (گوگل‌پلی)
            </button>
            <button 
              onClick={() => setActiveTab('freefire')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'freefire' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              ۳. فری‌فایر (مدیافایر)
            </button>
            <button 
              onClick={() => setActiveTab('tutorial')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'tutorial' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              آموزش نصب
            </button>
            <button 
              onClick={() => setActiveTab('github-guide')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'github-guide' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              راهنمای گیت‌هاب
            </button>
          </nav>

          <div className="flex items-center gap-2">
            <a 
              href={mediaFireUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-xs font-semibold rounded-xl shadow-lg shadow-orange-600/25 transition-all transform active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>دانلود مدیافایر B4GHUB</span>
            </a>
          </div>
        </div>
      </header>

      {/* Mobile Nav Bar */}
      <div className="md:hidden flex overflow-x-auto bg-slate-900 border-b border-slate-800 p-2 gap-2 no-scrollbar">
        <button 
          onClick={() => setActiveTab('home')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'home' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          خانه
        </button>
        <button 
          onClick={() => setActiveTab('zarchiver')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'zarchiver' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          ZArchiver
        </button>
        <button 
          onClick={() => setActiveTab('virtualmaster')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'virtualmaster' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          Virtual Master
        </button>
        <button 
          onClick={() => setActiveTab('freefire')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'freefire' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          فری‌فایر B4GHUB
        </button>
        <button 
          onClick={() => setActiveTab('tutorial')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'tutorial' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          آموزش نصب
        </button>
        <button 
          onClick={() => setActiveTab('github-guide')}
          className={`px-3 py-1.5 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 ${activeTab === 'github-guide' ? 'bg-orange-600 text-white' : 'text-slate-400 bg-slate-950'}`}
        >
          راهنمای گیت‌هاب
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            {/* Hero Section */}
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 p-6 md:p-12 shadow-2xl">
              <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url(/src/assets/images/free_fire_banner_1796125095255.jpg)' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
              
              <div className="relative z-10 max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
                  <Flame className="w-3.5 h-3.5" />
                  <span>لینک‌های مستقیم گوگل‌پلی و مدیافایر</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  مرجع دانلود مستقیم <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">ZArchiver و Virtual Master</span>
                </h2>
                
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  با کلیک روی دکمه‌های زیر مستقیماً به صفحه رسمی برنامه‌ها در <strong className="text-white">Google Play Store</strong> هدایت شوید و فایل فشرده <strong className="text-white">B4GHUB.zip</strong> فری‌فایر را از مدیافایر دریافت کنید.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <a 
                    href={zarchiverPlayStore} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-2xl shadow-xl shadow-blue-600/30 flex items-center gap-2 transition-all transform active:scale-95"
                  >
                    <Store className="w-4 h-4" />
                    <span>دانلود ZArchiver از گوگل‌پلی</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>

                  <a 
                    href={mediaFireUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-semibold rounded-2xl shadow-xl shadow-orange-600/30 flex items-center gap-2 transition-all transform active:scale-95"
                  >
                    <Download className="w-4 h-4" />
                    <span>دانلود فری‌فایر B4GHUB (مدیافایر)</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>
            </div>

            {/* Core 3 Apps Grid with Direct Store Buttons */}
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  <Layers className="w-5 h-5 text-orange-500" />
                  <span>برنامه‌ها و لینک‌های مستقیم دانلود</span>
                </h3>
                <span className="text-xs text-slate-400">ورود مستقیم به استور</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Card 1: ZArchiver */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all group">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                      <FolderArchive className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-blue-400 font-medium">برنامه اول (مدیر فایل)</span>
                      <h4 className="text-lg font-bold text-white mt-0.5">ZArchiver</h4>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      استخراج فایل‌های فشرده ZIP و RAR و مدیریت آسان فایل‌های OBB فری‌فایر در اندروید.
                    </p>
                  </div>
                  <div className="pt-6 space-y-2">
                    <a 
                      href={zarchiverPlayStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-blue-600/20"
                    >
                      <Store className="w-4 h-4" />
                      <span>نصب مستقیم از گوگل‌پلی</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button 
                      onClick={() => setActiveTab('zarchiver')}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl flex items-center justify-center gap-1 transition-all"
                    >
                      <span>راهنمای استفاده</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card 2: Virtual Master */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all group">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 group-hover:scale-110 transition-transform">
                      <Smartphone className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-amber-400 font-medium">برنامه دوم (ماشین مجازی)</span>
                      <h4 className="text-lg font-bold text-white mt-0.5">Virtual Master Android</h4>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      اجرای سیستم‌عامل اندروید مجزا درون گوشی برای اجرای روان و امن برنامه‌ها و بازی‌های مود شده.
                    </p>
                  </div>
                  <div className="pt-6 space-y-2">
                    <a 
                      href={virtualMasterPlayStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-amber-600/20"
                    >
                      <Store className="w-4 h-4" />
                      <span>جستجو و نصب از گوگل‌پلی</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button 
                      onClick={() => setActiveTab('virtualmaster')}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl flex items-center justify-center gap-1 transition-all"
                    >
                      <span>راهنمای استفاده</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Card 3: Free Fire B4GHUB */}
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all group">
                  <div className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 transition-transform">
                      <Flame className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs text-red-400 font-medium">بخش سوم (فری‌فایر)</span>
                      <h4 className="text-lg font-bold text-white mt-0.5">فایل B4GHUB.zip</h4>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">
                      فایل فشرده تخصصی فری‌فایر همراه با آموزش کامل نصب و دیتای کامل از سرور مدیافایر.
                    </p>
                  </div>
                  <div className="pt-6 space-y-2">
                    <a 
                      href={mediaFireUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-red-600/20"
                    >
                      <Download className="w-4 h-4" />
                      <span>دانلود مستقیم از مدیافایر</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                    <button 
                      onClick={() => setActiveTab('freefire')}
                      className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium rounded-xl flex items-center justify-center gap-1 transition-all"
                    >
                      <span>جزئیات فایل</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* GitHub Guide Banner */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="space-y-2 text-right">
                <div className="flex items-center gap-2 text-orange-400 text-xs font-semibold">
                  <Github className="w-4 h-4" />
                  <span>راهنمای آپلود در گیت‌هاب شما</span>
                </div>
                <h4 className="text-white font-bold text-base">چگونه این فایل‌ها را در ریپازیتوری گیت‌هاب خود قرار دهید؟</h4>
                <p className="text-slate-400 text-xs">
                  برای انتقال و میزبانی این پروژه در گیت‌هاب خود، راهنمای گام‌به‌گام را مطالعه کنید.
                </p>
              </div>
              <button 
                onClick={() => setActiveTab('github-guide')}
                className="px-5 py-2.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-medium rounded-xl flex items-center gap-2 shrink-0 transition-all"
              >
                <Code2 className="w-4 h-4" />
                <span>مشاهده راهنمای گیت‌هاب</span>
              </button>
            </div>
          </div>
        )}

        {/* ZARCHIVER VIEW */}
        {activeTab === 'zarchiver' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-blue-400">برنامه شماره ۱ (Google Play)</span>
                <h2 className="text-2xl font-bold text-white mt-1">مدیریت فایل ZArchiver</h2>
              </div>
              <a 
                href={zarchiverPlayStore}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-blue-600/20 transition-all"
              >
                <Store className="w-4 h-4" />
                <span>ورود به گوگل‌پلی</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">نصب ZArchiver از گوگل‌پلی</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    با کلیک روی دکمه زیر مستقیماً وارد صفحه رسمی ZArchiver در فروشگاه گوگل‌پلی می‌شوید تا نسخه اصلی و بدون مشکل آن را روی گوشی خود نصب کنید.
                  </p>
                  
                  <div className="pt-2">
                    <a 
                      href={zarchiverPlayStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-blue-600/25 transition-all"
                    >
                      <Store className="w-5 h-5" />
                      <span>باز کردن لینک گوگل‌پلی ZArchiver</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">آموزش استفاده برای استخراج فایل B4GHUB.zip</h3>
                  <ol className="space-y-3 text-sm text-slate-300 list-decimal list-inside">
                    <li className="p-2 bg-slate-950/60 rounded-lg">برنامه ZArchiver را از گوگل‌پلی دانلود و نصب کنید.</li>
                    <li className="p-2 bg-slate-950/60 rounded-lg">وارد حافظه گوشی و پوشه <strong className="text-orange-400">Download</strong> شوید.</li>
                    <li className="p-2 bg-slate-950/60 rounded-lg">روی فایل <code className="text-orange-400 font-mono">B4GHUB.zip</code> ضربه بزنید.</li>
                    <li className="p-2 bg-slate-950/60 rounded-lg">گزینه <strong className="text-white">Extract here</strong> را انتخاب کنید.</li>
                  </ol>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h4 className="text-white font-bold text-sm">دسترسی سریع</h4>
                  <p className="text-slate-300 text-xs">
                    پس از نصب ZArchiver، فایل مدیافایر را استخراج کرده و به سراغ برنامه دوم یعنی Virtual Master بروید.
                  </p>
                  <button 
                    onClick={() => setActiveTab('virtualmaster')}
                    className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all"
                  >
                    <span>برنامه دوم (Virtual Master)</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* VIRTUAL MASTER VIEW */}
        {activeTab === 'virtualmaster' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-amber-400">برنامه شماره ۲ (Google Play)</span>
                <h2 className="text-2xl font-bold text-white mt-1">ماشین مجازی Virtual Master Android</h2>
              </div>
              <a 
                href={virtualMasterPlayStore}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-amber-600/20 transition-all"
              >
                <Store className="w-4 h-4" />
                <span>جستجو در گوگل‌پلی</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">نصب Virtual Master از گوگل‌پلی</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    برای دسترسی به محیط ماشین مجازی اندروید، روی دکمه زیر کلیک کنید تا مستقیماً به صفحه جستجوی Virtual Master در گوگل‌پلی هدایت شوید.
                  </p>
                  
                  <div className="pt-2">
                    <a 
                      href={virtualMasterPlayStore}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-xl shadow-lg shadow-amber-600/25 transition-all"
                    >
                      <Store className="w-5 h-5" />
                      <span>ورود به گوگل‌پلی برای Virtual Master</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">مزایای استفاده از ویرچوال مستر در فری‌فایر</h3>
                  <ul className="space-y-3 text-sm text-slate-300 list-disc list-inside">
                    <li className="p-2 bg-slate-950/60 rounded-lg">اجرای همزمان بازی و ابزارهای کمکی بدون تداخل با سیستم اصلی.</li>
                    <li className="p-2 bg-slate-950/60 rounded-lg">محیط ایزوله و امن برای فایل‌های مود شده B4GHUB.</li>
                    <li className="p-2 bg-slate-950/60 rounded-lg">بدون نیاز به روت کردن گوشی اصلی.</li>
                  </ul>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h4 className="text-white font-bold text-sm">دانلود فایل فری‌فایر</h4>
                  <p className="text-slate-300 text-xs">
                    پس از آماده‌سازی برنامه‌ها، فایل B4GHUB.zip را از مدیافایر دریافت کنید.
                  </p>
                  <a 
                    href={mediaFireUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-md shadow-red-600/20"
                  >
                    <Download className="w-4 h-4" />
                    <span>دانلود مدیافایر B4GHUB</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* FREE FIRE B4GHUB VIEW */}
        {activeTab === 'freefire' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-red-400">بخش سوم (MediaFire)</span>
                <h2 className="text-2xl font-bold text-white mt-1">فایل فری‌فایر B4GHUB.zip</h2>
              </div>
              <a 
                href={mediaFireUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow-lg shadow-red-600/20 transition-all"
              >
                <Download className="w-4 h-4" />
                <span>دانلود مستقیم مدیافایر</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-lg font-bold text-white">لینک مستقیم دانلود از مدیافایر</h3>
                      <p className="text-slate-400 text-xs mt-1">فایل فشرده حاوی ابزارها و دیتای اختصاصی B4GHUB</p>
                    </div>
                    <a 
                      href={mediaFireUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-red-600/20"
                    >
                      <Download className="w-4 h-4" />
                      <span>ورود به مدیافایر</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-xs text-slate-400">لینک مستقیم:</span>
                    <div className="flex items-center justify-between gap-2 bg-slate-900 p-3 rounded-lg border border-slate-800 font-mono text-xs text-orange-300">
                      <span className="truncate">{mediaFireUrl}</span>
                      <button 
                        onClick={() => handleCopy(mediaFireUrl, 'mediafire')}
                        className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs flex items-center gap-1.5 shrink-0 transition-colors"
                      >
                        {copiedLink === 'mediafire' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedLink === 'mediafire' ? 'کپی شد' : 'کپی لینک'}</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h3 className="text-lg font-bold text-white">محتویات B4GHUB.zip</h3>
                  <p className="text-slate-300 text-sm leading-relaxed">
                    پس از دانلود این فایل، با استفاده از <strong className="text-blue-400">ZArchiver</strong> آن را از حالت فشرده خارج کرده و مراحل نصب را در <strong className="text-amber-400">Virtual Master</strong> یا گوشی خود انجام دهید.
                  </p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
                  <h4 className="text-white font-bold text-sm">آموزش نصب</h4>
                  <button 
                    onClick={() => setActiveTab('tutorial')}
                    className="w-full py-2.5 bg-orange-600 hover:bg-orange-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-orange-600/20"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>مشاهده راهنمای گام‌به‌گام</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TUTORIAL VIEW */}
        {activeTab === 'tutorial' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-emerald-400">راهنمای جامع</span>
                <h2 className="text-2xl font-bold text-white mt-1">آموزش نصب فری‌فایر و ابزارها با لینک‌های مستقیم</h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-blue-500"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                      ۰۱
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">نصب ZArchiver از گوگل‌پلی</h3>
                      <p className="text-xs text-slate-400">گام اول</p>
                    </div>
                  </div>
                  <a 
                    href={zarchiverPlayStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow transition-all"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>ورود به گوگل‌پلی</span>
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  مستقیماً از طریق دکمه بالا وارد گوگل‌پلی شده و برنامه <strong className="text-white">ZArchiver</strong> را دانلود و نصب کنید.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-amber-500"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                      ۰۲
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">نصب Virtual Master از گوگل‌پلی</h3>
                      <p className="text-xs text-slate-400">گام دوم</p>
                    </div>
                  </div>
                  <a 
                    href={virtualMasterPlayStore}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow transition-all"
                  >
                    <Store className="w-3.5 h-3.5" />
                    <span>جستجو در گوگل‌پلی</span>
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  برای اجرای محیط ماشین مجازی اندروید، برنامه <strong className="text-white">Virtual Master</strong> را از گوگل‌پلی دریافت کنید.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-red-500"></div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                      ۰۳
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">دانلود فایل B4GHUB.zip از مدیافایر</h3>
                      <p className="text-xs text-slate-400">گام سوم</p>
                    </div>
                  </div>
                  <a 
                    href={mediaFireUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow transition-all"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>دانلود مدیافایر</span>
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  فایل فری‌فایر B4GHUB را از لینک مدیافایر دانلود کرده، با ZArchiver استخراج نمایید و در دستگاه یا ویرچوال مستر نصب کنید.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* GITHUB GUIDE VIEW */}
        {activeTab === 'github-guide' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-orange-400">راهنمای انتشار</span>
                <h2 className="text-2xl font-bold text-white mt-1">نحوه قرار دادن فایل‌ها در ریپازیتوری گیت‌هاب شما</h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                <Github className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4">
                <h3 className="text-lg font-bold text-white">دستورات گیت برای آپلود پروژه در گیت‌هاب شخصی شما</h3>
                <p className="text-slate-300 text-sm leading-relaxed">
                  برای اینکه این پروژه کامل را در گیت‌هاب خود بارگذاری کنید و سایت را بالا بیاورید، کافی است دستورات زیر را در ترمینال سیستم خود (یا پوشه پروژه) اجرا کنید:
                </p>

                <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-orange-300 space-y-2 overflow-x-auto" dir="ltr">
                  <p>git init</p>
                  <p>git add .</p>
                  <p>git commit -m "Initial Free Fire & Android Hub project"</p>
                  <p>git branch -M main</p>
                  <p>git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git</p>
                  <p>git push -u origin main</p>
                </div>

                <p className="text-slate-400 text-xs">
                  (به جای <code className="text-orange-300">YOUR_USERNAME</code> و <code className="text-orange-300">YOUR_REPOSITORY</code> نام کاربری و نام ریپازیتوری گیت‌هاب خود را وارد کنید).
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 mt-20 py-8 px-4 text-center text-xs text-slate-500 space-y-2">
        <p>تمامی حقوق و لینک‌های مستقیم گوگل‌پلی و مدیافایر برای مرکز تخصصی اندروید و فری‌فایر محفوظ است.</p>
        <p className="font-mono text-[11px] text-slate-600">Google Play Store Direct Links & GitHub Integration Ready</p>
      </footer>
    </div>
  );
}
