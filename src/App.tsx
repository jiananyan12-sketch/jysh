/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";
import { 
  ShoppingBag, 
  Apple, 
  Users, 
  Wrench, 
  Home, 
  Plane, 
  Heart,
  ChevronRight,
  Phone,
  MapPin,
  Clock
} from "lucide-react";
import { useState } from "react";

// --- Components ---

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-orange-100 shadow-sm px-8 py-3">
    <div className="max-w-7xl mx-auto flex justify-center items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-orange-600 rounded-lg flex items-center justify-center">
          <div className="w-6 h-6 border-4 border-yellow-400 rounded-full"></div>
        </div>
        <div className="flex flex-col">
          <span className="text-xl font-black text-orange-600 leading-none">街驿生活</span>
        </div>
      </div>
    </div>
  </nav>
);

const Hero = () => (
  <section className="pt-24 pb-6 px-6">
    <div className="max-w-7xl mx-auto relative h-[450px] bg-gradient-to-r from-orange-600 to-orange-500 rounded-[3rem] overflow-hidden shadow-2xl flex items-center px-10 lg:px-20">
      <div className="z-10 w-full lg:w-3/5 text-left">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="inline-block bg-yellow-400 text-orange-900 text-xs font-bold px-4 py-1.5 rounded-full mb-6 shadow-sm tracking-widest"
        >
          您身边的全能生活管家
        </motion.div>
        <h1 className="text-4xl lg:text-6xl font-black text-white leading-tight mb-6">
          家门口的温暖驿站<br />
          <span className="text-yellow-300">便利触手可及</span>
        </h1>
        <p className="text-orange-50 text-lg opacity-90 max-w-md leading-relaxed">
          集超市、生鲜、维修、家政、旅游于一体，打造社区 15 分钟便利生活圈。
        </p>
      </div>

      <div className="absolute right-0 bottom-0 w-1/2 h-full hidden lg:flex items-center justify-center">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="relative w-80 h-80 rounded-[3rem] overflow-hidden border-8 border-white/20 shadow-2xl rotate-3"
        >
          <img 
            src="/src/assets/images/jy_mascot_mascot_1779197232603.png" 
            alt="JY Mascot Original" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ 
  icon: Icon, 
  title, 
  description, 
  color, 
  index 
}: any) => (
  <motion.div 
    initial={{ opacity: 0, y: 15 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.05 }}
    className="group bg-white rounded-2xl p-6 border border-orange-100 shadow-sm flex flex-col justify-between hover:border-orange-500 hover:shadow-lg transition-all duration-300 cursor-pointer"
  >
    <div className="flex items-start justify-between mb-6">
      <div className={`p-3 rounded-xl ${color.replace('bg-', 'bg-').replace('500', '100')} ${color.replace('bg-', 'text-')}`}>
        <Icon className="w-7 h-7" />
      </div>
      <span className="text-[10px] font-bold text-orange-400 uppercase tracking-widest leading-none">
        0{index + 1} / {title === '便民超市' ? 'Market' : title === '精选生鲜' ? 'Fresh' : title === '业主集市' ? 'Community' : title === '居家维修' ? 'Repair' : title === '家政服务' ? 'Household' : 'Travel'}
      </span>
    </div>
    <div>
      <h3 className="text-lg font-bold text-slate-800 mb-1 group-hover:text-orange-600 transition-colors tracking-tight">{title}</h3>
      <p className="text-slate-500 text-xs leading-relaxed">
        {description}
      </p>
    </div>
  </motion.div>
);

const Services = () => {
  const services = [
    {
      icon: ShoppingBag,
      title: "便民超市",
      description: "日用百货，急需用品，社区5分钟送达。",
      color: "bg-orange-500"
    },
    {
      icon: Apple,
      title: "精选生鲜",
      description: "产地直供，每日清晨空运补货，保证新鲜。",
      color: "bg-red-500"
    },
    {
      icon: Users,
      title: "业主集市",
      description: "邻里互助，闲置交易，温暖邻里互动空间。",
      color: "bg-yellow-500"
    },
    {
      icon: Wrench,
      title: "居家维修",
      description: "专业维修师傅，15分钟快速上门，价格透明。",
      color: "bg-blue-500"
    },
    {
      icon: Home,
      title: "家政服务",
      description: "精细保洁，专业月嫂，让家务变得轻松简单。",
      color: "bg-purple-500"
    },
    {
      icon: Plane,
      title: "度假旅游",
      description: "精选路线，邻里专享特惠，贴心定制专属行程。",
      color: "bg-green-500"
    }
  ];

  return (
    <section id="services" className="py-12 bg-[#FFF9F5]">
      <div className="max-w-7xl mx-auto px-6 h-full flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 flex-1">
          {services.map((service, index) => (
            <ServiceCard 
              key={index} 
              icon={service.icon}
              title={service.title}
              description={service.description}
              color={service.color}
              index={index} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="bg-orange-600 px-8 py-10 text-white text-sm font-medium text-center">
    <div className="max-w-7xl mx-auto flex flex-col gap-3">
      <div className="flex flex-wrap justify-center gap-x-12 gap-y-2">
        <span>联系地址：中山市石岐街道莲员东路25号3层（之五）</span>
        <span>联系电话：0760-88555911</span>
        <span>联系邮箱：1799299656@qq.com</span>
      </div>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-xs border-t border-white/10 pt-4 mt-2">
        <span>增值电信许可证: 粤B2-20260704</span>
        <span>备案号: 粤ICP备2024348927号-5</span>
        <span>©2026 广东街驿科技有限公司 版权所有</span>
      </div>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="min-h-screen bg-white selection:bg-orange-100 selection:text-orange-700">
      <Navbar />
      <main>
        <Hero />
        <Services />
      </main>
      <Footer />
    </div>
  );
}
