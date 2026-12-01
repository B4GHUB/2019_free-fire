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
  Code2
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'zarchiver' | 'virtualmaster' | 'freefire' | 'tutorial' | 'github-guide'>('tutorial');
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
        <span>آموزش کامل نصب همراه با لینک‌های مستقیم گوگل‌پلی و مدیافایر</span>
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
              ۱. ZArchiver
            </button>
            <button 
              onClick={() => setActiveTab('virtualmaster')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'virtualmaster' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              ۲. Virtual Master
            </button>
            <button 
              onClick={() => setActiveTab('freefire')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'freefire' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              ۳. فری‌فایر (B4GHUB)
            </button>
            <button 
              onClick={() => setActiveTab('tutorial')}
              className={`px-4 py-2 text-xs font-medium rounded-lg transition-all ${activeTab === 'tutorial' ? 'bg-orange-600 text-white shadow' : 'text-slate-400 hover:text-white hover:bg-slate-800/50'}`}
            >
              آموزش جامع نصب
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
          فری‌فایر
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
          گیت‌هاب
        </button>
      </div>

      <main className="max-w-7xl mx-auto px-4 lg:px-8 py-8">
        {/* HOME VIEW */}
        {activeTab === 'home' && (
          <div className="space-y-12">
            <div className="relative rounded-3xl overflow-hidden border border-slate-800 bg-gradient-to-br from-slate-900 via-slate-900/90 to-slate-950 p-6 md:p-12 shadow-2xl">
              <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: 'url(/src/assets/images/free_fire_banner_1796125095255.jpg)' }}></div>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
              
              <div className="relative z-10 max-w-3xl space-y-6">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/20 text-orange-400 text-xs font-semibold">
                  <Flame className="w-3.5 h-3.5" />
                  <span>آموزش کامل نصب و لینک‌های مستقیم</span>
                </div>
                
                <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
                  مرجع تخصصی نصب <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-400">فری‌فایر و ابزارهای اندروید</span>
                </h2>
                
                <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                  تمامی ابزارهای مورد نیاز شامل <strong className="text-white">ZArchiver</strong> و <strong className="text-white">Virtual Master</strong> با لینک مستقیم گوگل‌پلی و فایل فشرده <strong className="text-white">B4GHUB.zip</strong> از مدیافایر در اینجا قرار دارد.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-4">
                  <button 
                    onClick={() => setActiveTab('tutorial')}
                    className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white text-sm font-semibold rounded-2xl shadow-xl shadow-orange-600/30 flex items-center gap-2 transition-all transform active:scale-95"
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>مشاهده آموزش جامع نصب</span>
                  </button>

                  <a 
                    href={mediaFireUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold rounded-2xl border border-slate-700 flex items-center gap-2 transition-all"
                  >
                    <Download className="w-4 h-4 text-orange-400" />
                    <span>دانلود مدیافایر B4GHUB</span>
                    <ExternalLink className="w-3.5 h-3.5 text-slate-400 mr-1" />
                  </a>
                </div>
              </div>
            </div>

            {/* Core 3 Apps Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400">
                    <FolderArchive className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">1. ZArchiver (مدیر فایل)</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">برنامه رسمی استخراج فایل‌های فشرده و انتقال دیتای OBB.</p>
                </div>
                <div className="pt-6 space-y-2">
                  <a href={zarchiverPlayStore} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2">
                    <Store className="w-4 h-4" />
                    <span>نصب از گوگل‌پلی</span>
                  </a>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400">
                    <Smartphone className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">2. Virtual Master</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">ماشین مجازی اندروید برای اجرای امن و روان بازی‌ها.</p>
                </div>
                <div className="pt-6 space-y-2">
                  <a href={virtualMasterPlayStore} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2">
                    <Store className="w-4 h-4" />
                    <span>نصب از گوگل‌پلی</span>
                  </a>
                </div>
              </div>

              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-500/50 transition-all">
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400">
                    <Flame className="w-6 h-6" />
                  </div>
                  <h4 className="text-lg font-bold text-white">3. فایل B4GHUB.zip</h4>
                  <p className="text-slate-400 text-xs leading-relaxed">فایل فشرده فری‌فایر آماده دانلود از مدیافایر.</p>
                </div>
                <div className="pt-6 space-y-2">
                  <a href={mediaFireUrl} target="_blank" rel="noopener noreferrer" className="w-full py-2.5 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-2">
                    <Download className="w-4 h-4" />
                    <span>دانلود از مدیافایر</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ZARCHIVER VIEW */}
        {activeTab === 'zarchiver' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-blue-400">برنامه اول</span>
                <h2 className="text-2xl font-bold text-white mt-1">مدیریت فایل ZArchiver</h2>
              </div>
              <a href={zarchiverPlayStore} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                <Store className="w-4 h-4" />
                <span>نصب از گوگل‌پلی</span>
              </a>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                برای استخراج فایل فشرده <code className="text-orange-400 font-mono">B4GHUB.zip</code> و انتقال فایل‌های OBB به پوشه بازی فری‌فایر، برنامه ZArchiver بهترین گزینه است.
              </p>
              <a href={zarchiverPlayStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-xl shadow">
                <Store className="w-5 h-5" />
                <span>ورود به گوگل‌پلی برای نصب ZArchiver</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* VIRTUAL MASTER VIEW */}
        {activeTab === 'virtualmaster' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-amber-400">برنامه دوم</span>
                <h2 className="text-2xl font-bold text-white mt-1">ماشین مجازی Virtual Master</h2>
              </div>
              <a href={virtualMasterPlayStore} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                <Store className="w-4 h-4" />
                <span>نصب از گوگل‌پلی</span>
              </a>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                با نصب <strong className="text-white">Virtual Master</strong> می‌توانید یک سیستم‌عامل اندروید مجزا برای اجرای بازی‌های مود شده داشته باشید.
              </p>
              <a href={virtualMasterPlayStore} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-500 text-white text-sm font-semibold rounded-xl shadow">
                <Store className="w-5 h-5" />
                <span>ورود به گوگل‌پلی برای نصب Virtual Master</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* FREE FIRE VIEW */}
        {activeTab === 'freefire' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-red-400">بخش سوم</span>
                <h2 className="text-2xl font-bold text-white mt-1">فایل فری‌فایر B4GHUB.zip</h2>
              </div>
              <a href={mediaFireUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                <Download className="w-4 h-4" />
                <span>دانلود مدیافایر</span>
              </a>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <p className="text-slate-300 text-sm leading-relaxed">
                فایل فشرده تخصصی فری‌فایر را مستقیماً از سرور مدیافایر دانلود کنید.
              </p>
              <a href={mediaFireUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-500 text-white text-sm font-semibold rounded-xl shadow">
                <Download className="w-5 h-5" />
                <span>دانلود مستقیم از مدیافایر (B4GHUB.zip)</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}

        {/* TUTORIAL VIEW */}
        {activeTab === 'tutorial' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-semibold text-emerald-400">آموزش جامع و گام‌به‌گام</span>
                <h2 className="text-2xl font-bold text-white mt-1">راهنمای کامل نصب همراه با لینک‌های مستقیم</h2>
              </div>
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <BookOpen className="w-6 h-6" />
              </div>
            </div>

            <div className="space-y-6">
              {/* Step 1 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-blue-500"></div>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm">
                      ۰۱
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">نصب ZArchiver (مدیر فایل)</h3>
                      <p className="text-xs text-slate-400">گام اول</p>
                    </div>
                  </div>
                  <a href={zarchiverPlayStore} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                    <Store className="w-3.5 h-3.5" />
                    <span>نصب از گوگل‌پلی</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  ابتدا از طریق دکمه بالای صفحه وارد گوگل‌پلی شوید و برنامه <strong className="text-white">ZArchiver</strong> را روی گوشی خود نصب کنید. این برنامه برای استخراج فایل‌های فشرده ضروری است.
                </p>
              </div>

              {/* Step 2 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-amber-500"></div>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-sm">
                      ۰۲
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">نصب Virtual Master (ماشین مجازی)</h3>
                      <p className="text-xs text-slate-400">گام دوم</p>
                    </div>
                  </div>
                  <a href={virtualMasterPlayStore} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                    <Store className="w-3.5 h-3.5" />
                    <span>نصب از گوگل‌پلی</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  سپس برنامه <strong className="text-white">Virtual Master Android</strong> را از لینک گوگل‌پلی بالا نصب کنید تا محیط ایزوله برای اجرای بازی فراهم شود.
                </p>
              </div>

              {/* Step 3 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-red-500"></div>
                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 font-bold text-sm">
                      ۰۳
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-white">دانلود فایل B4GHUB.zip از مدیافایر</h3>
                      <p className="text-xs text-slate-400">گام سوم</p>
                    </div>
                  </div>
                  <a href={mediaFireUrl} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-xs font-semibold rounded-xl flex items-center gap-2 shadow">
                    <Download className="w-3.5 h-3.5" />
                    <span>دانلود مدیافایر</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  از طریق دکمه بالای صفحه، فایل فشرده <code className="text-orange-400 font-mono">B4GHUB.zip</code> را از مدیافایر دانلود کنید.
                </p>
              </div>

              {/* Step 4 */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-2 h-full bg-emerald-500"></div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm">
                    ۰۴
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">استخراج و نصب نهایی</h3>
                    <p className="text-xs text-slate-400">گام پایانی</p>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed pr-13">
                  با استفاده از ZArchiver فایل B4GHUB.zip را استخراج کرده، فایل APK فری‌فایر را نصب و پوشه دیتا را در مسیر obb قرار دهید و از بازی لذت ببرید!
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
                <span className="text-xs font-semibold text-orange-400">گیت‌هاب</span>
                <h2 className="text-2xl font-bold text-white mt-1">همگام‌سازی و آپلود روی ریپازیتوری</h2>
              </div>
              <Github className="w-8 h-8 text-orange-400" />
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 space-y-4">
              <p className="text-slate-300 text-sm">
                این پروژه با موفقیت روی ریپازیتوری شما (<code className="text-orange-400 font-mono">B4GHUB/2019_free-fire</code>) آپلود شد و تمامی آموزش‌ها و لینک‌ها در فایل README.md و وب‌اپلیکیشن قرار گرفت.
              </p>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800/80 bg-slate-950 mt-20 py-8 px-4 text-center text-xs text-slate-500 space-y-2">
        <p>مرکز تخصصی اندروید و فری‌فایر · تمامی لینک‌های گوگل‌پلی و مدیافایر فعال است.</p>
      </footer>
    </div>
  );
}
